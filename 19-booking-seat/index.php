<?php
require 'db.php';

$message = '';

if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['action'])) {
    if ($_POST['action'] == 'book') {
        $seat_number = $_POST['seat_number'] ?? '';
        $passenger_name = trim($_POST['passenger_name'] ?? '');

        if (!empty($seat_number) && !empty($passenger_name)) {
            $stmt = $pdo->prepare("SELECT status FROM seats WHERE seat_number = :seat_number");
            $stmt->execute(['seat_number' => $seat_number]);
            $seat = $stmt->fetch();

            if ($seat && $seat['status'] == 'available') {
                $update = $pdo->prepare("UPDATE seats SET status = 'booked', booked_by = :name WHERE seat_number = :seat_number");
                if ($update->execute(['name' => $passenger_name, 'seat_number' => $seat_number])) {
                    $message = "<div class='alert success'>Seat $seat_number successfully booked for " . htmlspecialchars($passenger_name) . ".</div>";
                } else {
                    $message = "<div class='alert error'>Failed to book the seat. Please try again.</div>";
                }
            } else {
                $message = "<div class='alert error'>Sorry, seat $seat_number is already booked or invalid.</div>";
            }
        } else {
            $message = "<div class='alert error'>Please select a seat and enter your name.</div>";
        }
    }
}

// Fetch all seats
$stmt = $pdo->query("SELECT * FROM seats ORDER BY LENGTH(seat_number), seat_number");
$seats = $stmt->fetchAll(PDO::FETCH_ASSOC);

$seatMap = [];
foreach ($seats as $seat) {
    preg_match('/(\d+)([A-Z]+)/', $seat['seat_number'], $matches);
    if(count($matches) == 3) {
        $row = $matches[1];
        $col = $matches[2];
        $seatMap[$row][$col] = $seat;
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SkyHigh Airways - Seat Booking</title>
    <style>
        :root {
            --bg-color: #fcfcfc;
            --text-color: #2c3e50;
            --primary: #34495e;
            --available-bg: #ecf0f1;
            --available-text: #2c3e50;
            --available-border: #bdc3c7;
            --booked-bg: #f9ebea;
            --booked-text: #c0392b;
            --booked-border: #f5b7b1;
            --selected-bg: #34495e;
            --selected-text: #ffffff;
            --selected-border: #2c3e50;
            --aisle-width: 40px;
        }

        body {
            font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: var(--bg-color);
            color: var(--text-color);
            margin: 0;
            padding: 3rem 2rem;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            min-height: 100vh;
        }

        .container {
            display: flex;
            gap: 4rem;
            max-width: 1000px;
            width: 100%;
        }

        .plane {
            background: #ffffff;
            padding: 2.5rem 3rem;
            border-radius: 60px 60px 15px 15px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.03);
            border: 1px solid #eaeaea;
        }

        .cockpit {
            height: 70px;
            border-bottom: 2px solid #f0f0f0;
            margin-bottom: 2.5rem;
            position: relative;
        }
        
        .cockpit::after {
            content: '';
            position: absolute;
            top: 15px;
            left: 50%;
            transform: translateX(-50%);
            width: 80px;
            height: 25px;
            background: #f7f9fa;
            border-radius: 12px;
            border: 1px solid #eaeaea;
        }

        .row {
            display: flex;
            margin-bottom: 1.2rem;
            align-items: center;
        }

        .row-number {
            width: 30px;
            text-align: left;
            font-weight: 500;
            color: #95a5a6;
            font-size: 0.9rem;
        }

        .seats-group {
            display: flex;
            gap: 12px;
        }

        .aisle {
            width: var(--aisle-width);
        }

        .seat {
            width: 42px;
            height: 46px;
            border-radius: 6px 6px 4px 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.85rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s ease;
            position: relative;
            user-select: none;
        }

        .seat.available {
            background-color: var(--available-bg);
            color: var(--available-text);
            border: 1px solid var(--available-border);
        }

        .seat.available:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0,0,0,0.06);
            background-color: #e0e6ed;
            border-color: #aab7c4;
        }

        .seat.booked {
            background-color: var(--booked-bg);
            color: var(--booked-text);
            border: 1px solid var(--booked-border);
            cursor: not-allowed;
            opacity: 0.85;
        }

        .seat.selected {
            background-color: var(--selected-bg);
            color: var(--selected-text);
            border: 1px solid var(--selected-border);
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }

        /* Booking Panel */
        .booking-panel {
            background: #ffffff;
            padding: 2.5rem;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.03);
            border: 1px solid #eaeaea;
            flex: 1;
            align-self: flex-start;
            position: sticky;
            top: 3rem;
        }

        h1 {
            font-size: 1.6rem;
            font-weight: 600;
            margin-top: 0;
            margin-bottom: 0.5rem;
            color: #2c3e50;
            letter-spacing: -0.5px;
        }

        p.subtitle {
            color: #7f8c8d;
            margin-bottom: 2.5rem;
            font-size: 0.95rem;
        }

        .form-group {
            margin-bottom: 1.8rem;
        }

        label {
            display: block;
            margin-bottom: 0.6rem;
            font-weight: 500;
            color: #34495e;
            font-size: 0.9rem;
        }

        input[type="text"] {
            width: 100%;
            padding: 0.8rem 1rem;
            border: 1px solid #dcdde1;
            border-radius: 6px;
            font-size: 1rem;
            color: #2c3e50;
            box-sizing: border-box;
            transition: all 0.2s ease;
            background-color: #fafafa;
        }

        input[type="text"]:focus {
            outline: none;
            border-color: #7f8c8d;
            background-color: #ffffff;
        }

        input[type="text"][readonly] {
            background-color: #f4f6f7;
            color: #7f8c8d;
            cursor: default;
        }

        button {
            width: 100%;
            padding: 0.9rem;
            background-color: #34495e;
            color: white;
            border: none;
            border-radius: 6px;
            font-size: 1rem;
            font-weight: 500;
            cursor: pointer;
            transition: background-color 0.2s ease;
        }

        button:hover:not([disabled]) {
            background-color: #2c3e50;
        }
        
        button[disabled] {
            background-color: #bdc3c7;
            cursor: not-allowed;
            opacity: 0.7;
        }

        .alert {
            padding: 1rem 1.2rem;
            border-radius: 6px;
            margin-bottom: 2rem;
            font-size: 0.9rem;
            line-height: 1.5;
        }

        .alert.success {
            background-color: #f4fbf5;
            color: #27ae60;
            border: 1px solid #d5ecd4;
        }

        .alert.error {
            background-color: #fdf5f5;
            color: #c0392b;
            border: 1px solid #fadbd8;
        }

        .legend {
            display: flex;
            gap: 1.5rem;
            margin-top: 2.5rem;
            padding-top: 1.5rem;
            border-top: 1px solid #f0f0f0;
        }

        .legend-item {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            font-size: 0.85rem;
            color: #7f8c8d;
            font-weight: 500;
        }

        .legend-box {
            width: 16px;
            height: 16px;
            border-radius: 4px;
        }

        @media (max-width: 900px) {
            .container {
                flex-direction: column;
                align-items: center;
            }
            .booking-panel {
                width: 100%;
                box-sizing: border-box;
                position: static;
            }
        }
    </style>
</head>
<body>

<div class="container">
    <div class="plane">
        <div class="cockpit"></div>
        
        <?php foreach ($seatMap as $rowNum => $cols): ?>
            <div class="row">
                <div class="row-number"><?= $rowNum ?></div>
                <div class="seats-group">
                    <?php 
                    $leftCols = ['A', 'B', 'C'];
                    foreach ($leftCols as $c) {
                        if(isset($cols[$c])) {
                            $seat = $cols[$c];
                            $class = $seat['status'] == 'booked' ? 'booked' : 'available';
                            $title = $seat['status'] == 'booked' ? "Booked by: " . htmlspecialchars($seat['booked_by']) : "Available";
                            echo "<div class='seat $class' data-seat='{$seat['seat_number']}' title='$title'>$c</div>";
                        }
                    }
                    ?>
                </div>
                <div class="aisle"></div>
                <div class="seats-group">
                    <?php 
                    $rightCols = ['D', 'E', 'F'];
                    foreach ($rightCols as $c) {
                        if(isset($cols[$c])) {
                            $seat = $cols[$c];
                            $class = $seat['status'] == 'booked' ? 'booked' : 'available';
                            $title = $seat['status'] == 'booked' ? "Booked by: " . htmlspecialchars($seat['booked_by']) : "Available";
                            echo "<div class='seat $class' data-seat='{$seat['seat_number']}' title='$title'>$c</div>";
                        }
                    }
                    ?>
                </div>
            </div>
        <?php endforeach; ?>
    </div>

    <div class="booking-panel">
        <h1>Flight Booking</h1>
        <p class="subtitle">Select a seat from the map to proceed.</p>

        <?= $message ?>

        <form method="POST" action="">
            <input type="hidden" name="action" value="book">
            <div class="form-group">
                <label for="seat_number">Selected Seat</label>
                <input type="text" id="seat_number" name="seat_number" readonly placeholder="No seat selected" required>
            </div>
            
            <div class="form-group">
                <label for="passenger_name">Passenger Name</label>
                <input type="text" id="passenger_name" name="passenger_name" placeholder="Enter passenger name" required autocomplete="off">
            </div>

            <button type="submit" id="bookBtn" disabled>Confirm Booking</button>
        </form>

        <div class="legend">
            <div class="legend-item">
                <div class="legend-box" style="background: var(--available-bg); border: 1px solid var(--available-border);"></div> Available
            </div>
            <div class="legend-item">
                <div class="legend-box" style="background: var(--booked-bg); border: 1px solid var(--booked-border);"></div> Booked
            </div>
            <div class="legend-item">
                <div class="legend-box" style="background: var(--selected-bg);"></div> Selected
            </div>
        </div>
    </div>
</div>

<script>
    document.addEventListener('DOMContentLoaded', () => {
        const seats = document.querySelectorAll('.seat.available');
        const seatInput = document.getElementById('seat_number');
        const bookBtn = document.getElementById('bookBtn');
        const passengerInput = document.getElementById('passenger_name');

        seats.forEach(seat => {
            seat.addEventListener('click', function() {
                // Remove selected class from all
                document.querySelectorAll('.seat.selected').forEach(s => s.classList.remove('selected'));
                
                // Add to current
                this.classList.add('selected');
                
                // Update input
                const seatNum = this.getAttribute('data-seat');
                seatInput.value = seatNum;
                
                // Enable button
                bookBtn.disabled = false;
                passengerInput.focus();
            });
        });
    });
</script>

</body>
</html>
