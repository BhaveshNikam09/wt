<?php
$bill = '';
$units = '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $units = isset($_POST['units']) ? floatval($_POST['units']) : 0;
    
    if ($units < 0) {
        $bill = "Invalid input.";
    } else {
        if ($units <= 50) {
            $cost = $units * 3.50;
        } elseif ($units <= 150) {
            $cost = (50 * 3.50) + (($units - 50) * 4.00);
        } elseif ($units <= 250) {
            $cost = (50 * 3.50) + (100 * 4.00) + (($units - 150) * 5.20);
        } else {
            $cost = (50 * 3.50) + (100 * 4.00) + (100 * 5.20) + (($units - 250) * 6.50);
        }
        $bill = "Rs. " . number_format($cost, 2);
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Electricity Bill Calculator</title>
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            background-color: #eaeef1;
            color: #333;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 20px;
        }

        .calculator-wrapper {
            background-color: #ffffff;
            border-radius: 10px;
            padding: 35px;
            width: 100%;
            max-width: 400px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
            border-top: 5px solid #4a7c59;
        }

        h2 {
            text-align: center;
            font-weight: 500;
            margin-bottom: 25px;
            color: #2c3e2f;
            font-size: 22px;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            margin-bottom: 8px;
            font-size: 14px;
            color: #555;
        }

        .form-group input {
            width: 100%;
            padding: 12px 15px;
            border: 1px solid #ccc;
            border-radius: 6px;
            font-size: 16px;
            color: #333;
            transition: border-color 0.2s ease-in-out;
            outline: none;
        }

        .form-group input:focus {
            border-color: #4a7c59;
        }

        button {
            width: 100%;
            background-color: #4a7c59;
            color: white;
            border: none;
            padding: 14px;
            font-size: 16px;
            border-radius: 6px;
            cursor: pointer;
            transition: background-color 0.2s ease;
            font-weight: 500;
        }

        button:hover {
            background-color: #3c6347;
        }

        .result-panel {
            margin-top: 25px;
            padding: 20px;
            background-color: #f9fbf9;
            border: 1px solid #e1e8e3;
            border-radius: 6px;
            text-align: center;
        }

        .result-label {
            font-size: 13px;
            color: #777;
            margin-bottom: 8px;
        }

        .result-value {
            font-size: 26px;
            color: #2c3e2f;
            font-weight: 600;
        }

        .units-info {
            font-size: 13px;
            color: #777;
            margin-top: 5px;
        }
    </style>
</head>
<body>

    <div class="calculator-wrapper">
        <h2>Electricity Bill</h2>
        <form method="POST" action="">
            <div class="form-group">
                <label for="units">Number of units consumed</label>
                <input type="number" id="units" name="units" min="0" step="any" placeholder="Enter units" value="<?php echo htmlspecialchars($units); ?>" required>
            </div>
            <button type="submit">Calculate</button>
        </form>

        <?php if ($bill !== ''): ?>
        <div class="result-panel">
            <div class="result-label">Amount Payable</div>
            <div class="result-value"><?php echo $bill; ?></div>
            <div class="result-info">For <?php echo htmlspecialchars($units); ?> units</div>
        </div>
        <?php endif; ?>
    </div>

</body>
</html>
