document.addEventListener('DOMContentLoaded', () => {
    const mainInput = document.getElementById('mainInput');
    const searchTarget = document.getElementById('searchTarget');
    const mainResult = document.getElementById('mainResult');

    const reverseBtn = document.getElementById('reverseBtn');
    const sortAscBtn = document.getElementById('sortAscBtn');
    const sortDescBtn = document.getElementById('sortDescBtn');
    const linearSearchBtn = document.getElementById('linearSearchBtn');
    const binarySearchBtn = document.getElementById('binarySearchBtn');

    // Helper: Parse array as strings
    const getArray = () => {
        const val = mainInput.value.trim();
        if (!val) return [];
        return val.split(',').map(item => item.trim()).filter(item => item !== '');
    };

    // Helper: Parse array prioritizing numbers if possible
    const getNumberArray = () => {
        const arr = getArray();
        const numArr = arr.map(Number).filter(n => !isNaN(n));
        return (numArr.length === arr.length && arr.length > 0) ? numArr : arr;
    };

    const displayError = (msg) => {
        mainResult.textContent = msg;
        mainResult.style.color = '#e74c3c';
    };

    const displaySuccess = (msg, isHtml = false) => {
        if (isHtml) {
            mainResult.innerHTML = msg;
        } else {
            mainResult.textContent = msg;
        }
        mainResult.style.color = '#2c3e50';
    };

    const displayArray = (arr) => {
        mainResult.textContent = '[ ' + arr.join(', ') + ' ]';
        mainResult.style.color = '#4a90e2';
        
        // Update input field to reflect the new array state
        mainInput.value = arr.join(', ');
    };

    // --- Reverse ---
    reverseBtn.addEventListener('click', () => {
        const arr = getArray();
        if (arr.length === 0) return displayError('Please enter elements first.');
        arr.reverse();
        displayArray(arr);
    });

    // --- Sort Ascending ---
    sortAscBtn.addEventListener('click', () => {
        const arr = getNumberArray();
        if (arr.length === 0) return displayError('Please enter elements first.');
        
        const allNumbers = arr.every(item => typeof item === 'number');
        if (allNumbers) {
            arr.sort((a, b) => a - b);
        } else {
            arr.sort();
        }
        displayArray(arr);
    });

    // --- Sort Descending ---
    sortDescBtn.addEventListener('click', () => {
        const arr = getNumberArray();
        if (arr.length === 0) return displayError('Please enter elements first.');
        
        const allNumbers = arr.every(item => typeof item === 'number');
        if (allNumbers) {
            arr.sort((a, b) => b - a);
        } else {
            arr.sort();
            arr.reverse();
        }
        displayArray(arr);
    });

    // --- Search Helper ---
    const performSearch = (type) => {
        const arr = getNumberArray();
        const targetStr = searchTarget.value.trim();
        
        if (arr.length === 0) return displayError('Please enter array elements first.');
        if (!targetStr) return displayError('Please enter a target element to search for.');

        const allNumbers = arr.every(item => typeof item === 'number');
        const target = allNumbers ? Number(targetStr) : targetStr;

        if (allNumbers && isNaN(target)) {
            return displayError('Target must be a number for a numeric array.');
        }

        if (type === 'linear') {
            const foundIndex = arr.indexOf(target);
            if (foundIndex !== -1) {
                displaySuccess(`Found <strong style="color:#2ecc71;">${target}</strong> at index <strong style="color:#2ecc71;">${foundIndex}</strong> (Linear)`, true);
            } else {
                displayError(`Target ${target} not found (Linear)`);
            }
        } else if (type === 'binary') {
            // Check if sorted ascending
            let isSorted = true;
            for (let i = 1; i < arr.length; i++) {
                if (arr[i - 1] > arr[i]) {
                    isSorted = false;
                    break;
                }
            }
            
            if (!isSorted) {
                return displayError('Array must be sorted ascending for Binary Search. Click "Sort Ascending" first.');
            }

            let left = 0;
            let right = arr.length - 1;
            let foundIndex = -1;
            
            while (left <= right) {
                const mid = Math.floor((left + right) / 2);
                if (arr[mid] === target) {
                    foundIndex = mid;
                    break;
                } else if (arr[mid] < target) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
            
            if (foundIndex !== -1) {
                displaySuccess(`Found <strong style="color:#2ecc71;">${target}</strong> at index <strong style="color:#2ecc71;">${foundIndex}</strong> (Binary)`, true);
            } else {
                displayError(`Target ${target} not found (Binary)`);
            }
        }
    };

    linearSearchBtn.addEventListener('click', () => performSearch('linear'));
    binarySearchBtn.addEventListener('click', () => performSearch('binary'));
});
