document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("drawingCanvas");
    const ctx = canvas.getContext("2d");
    
    // Tools buttons
    const toolBtns = document.querySelectorAll(".tool-btn");
    const clearBtn = document.getElementById("clearBtn");
    
    let currentTool = "line";
    
    // Drawing state
    let isDrawing = false;
    let startX = 0;
    let startY = 0;
    let snapshot = null;
    
    // Resize canvas
    function resizeCanvas() {
        const container = canvas.parentElement;
        canvas.width = container.clientWidth;
        // Make it a nice rectangle
        canvas.height = Math.min(container.clientWidth * 0.6, 600);
        
        // Setup initial canvas styles
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.strokeStyle = "#2c3e50"; // Dark slate color for drawings
    }
    
    // Initialize canvas size
    resizeCanvas();
    window.addEventListener("resize", () => {
        // Only resize if drawing is empty or to preserve drawing we need to redraw
        // For simplicity, we just resize and it clears.
        const confirmResize = confirm("Resizing window will clear the canvas. Continue?");
        if (confirmResize) {
            resizeCanvas();
        }
    });
    
    // Change tool
    toolBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelector(".tool-btn.active").classList.remove("active");
            btn.classList.add("active");
            currentTool = btn.getAttribute("data-tool");
        });
    });
    
    // Clear Canvas
    clearBtn.addEventListener("click", () => {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    });
    
    // Drawing Logic
    const startDraw = (e) => {
        isDrawing = true;
        // Get mouse coordinates relative to canvas
        const rect = canvas.getBoundingClientRect();
        startX = e.clientX - rect.left;
        startY = e.clientY - rect.top;
        
        // Save snapshot of canvas so we can preview the shape while dragging
        snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    };
    
    const drawing = (e) => {
        if (!isDrawing) return;
        
        // Restore snapshot to clear preview
        ctx.putImageData(snapshot, 0, 0);
        
        const rect = canvas.getBoundingClientRect();
        const currentX = e.clientX - rect.left;
        const currentY = e.clientY - rect.top;
        
        ctx.beginPath();
        if (currentTool === "line") {
            ctx.moveTo(startX, startY);
            ctx.lineTo(currentX, currentY);
        } else if (currentTool === "rectangle") {
            const width = currentX - startX;
            const height = currentY - startY;
            ctx.rect(startX, startY, width, height);
        } else if (currentTool === "circle") {
            const radius = Math.sqrt(Math.pow(currentX - startX, 2) + Math.pow(currentY - startY, 2));
            ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        }
        ctx.stroke();
    };
    
    const stopDraw = () => {
        isDrawing = false;
    };
    
    // Mouse Events
    canvas.addEventListener("mousedown", startDraw);
    canvas.addEventListener("mousemove", drawing);
    canvas.addEventListener("mouseup", stopDraw);
    canvas.addEventListener("mouseout", stopDraw);
    
    // Touch Events for mobile support
    const getTouchPos = (canvasDom, touchEvent) => {
        const rect = canvasDom.getBoundingClientRect();
        return {
            clientX: touchEvent.touches[0].clientX,
            clientY: touchEvent.touches[0].clientY
        };
    };

    canvas.addEventListener("touchstart", (e) => {
        e.preventDefault();
        const pos = getTouchPos(canvas, e);
        startDraw(pos);
    }, { passive: false });

    canvas.addEventListener("touchmove", (e) => {
        e.preventDefault();
        const pos = getTouchPos(canvas, e);
        drawing(pos);
    }, { passive: false });

    canvas.addEventListener("touchend", stopDraw);
});
