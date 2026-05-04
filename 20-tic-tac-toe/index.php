<?php
session_start();

// Initialize the game if not set or reset requested
if (!isset($_SESSION['board']) || isset($_POST['reset'])) {
    $_SESSION['board'] = array_fill(0, 9, '');
    $_SESSION['turn'] = 'X';
    $_SESSION['winner'] = null;
    $_SESSION['winning_line'] = [];
}

// Function to check for a winner
function checkWinner($board) {
    $winning_combinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6]             // Diagonals
    ];

    foreach ($winning_combinations as $combo) {
        if ($board[$combo[0]] !== '' && 
            $board[$combo[0]] === $board[$combo[1]] && 
            $board[$combo[1]] === $board[$combo[2]]) {
            return ['winner' => $board[$combo[0]], 'line' => $combo];
        }
    }
    
    if (!in_array('', $board)) {
        return ['winner' => 'Draw', 'line' => []];
    }

    return null;
}

// Handle a move
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['cell']) && $_SESSION['winner'] === null) {
    $cell = (int)$_POST['cell'];
    
    // Check if the cell is empty
    if ($_SESSION['board'][$cell] === '') {
        $_SESSION['board'][$cell] = $_SESSION['turn'];
        
        $result = checkWinner($_SESSION['board']);
        if ($result) {
            $_SESSION['winner'] = $result['winner'];
            $_SESSION['winning_line'] = $result['line'];
        } else {
            // Switch turn
            $_SESSION['turn'] = ($_SESSION['turn'] === 'X') ? 'O' : 'X';
        }
    }
}

$board = $_SESSION['board'];
$turn = $_SESSION['turn'];
$winner = $_SESSION['winner'];
$winning_line = $_SESSION['winning_line'];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PHP Tic-Tac-Toe</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600&display=swap');

        :root {
            --bg-color: #0f172a;
            --surface-color: #1e293b;
            --text-color: #f8fafc;
            --primary-color: #3b82f6;
            --x-color: #ef4444;
            --o-color: #10b981;
            --board-bg: #334155;
            --border-radius: 1rem;
        }

        body {
            font-family: 'Outfit', sans-serif;
            background-color: var(--bg-color);
            color: var(--text-color);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            margin: 0;
            padding: 2rem;
            box-sizing: border-box;
        }

        .game-container {
            background-color: var(--surface-color);
            padding: 2.5rem;
            border-radius: var(--border-radius);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2);
            text-align: center;
            max-width: 400px;
            width: 100%;
        }

        h1 {
            margin-top: 0;
            font-size: 2.5rem;
            font-weight: 600;
            background: linear-gradient(135deg, #60a5fa, #3b82f6);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 0.5rem;
        }

        .status {
            font-size: 1.25rem;
            margin-bottom: 2rem;
            height: 1.5rem;
            font-weight: 400;
        }

        .status span.x { color: var(--x-color); font-weight: 600; }
        .status span.o { color: var(--o-color); font-weight: 600; }

        .board {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            background-color: var(--board-bg);
            padding: 10px;
            border-radius: 0.75rem;
            margin-bottom: 2rem;
        }

        .cell {
            background-color: var(--surface-color);
            border: none;
            border-radius: 0.5rem;
            aspect-ratio: 1;
            font-size: 3rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text-color);
            font-family: 'Outfit', sans-serif;
            padding: 0;
        }

        .cell:hover:not(:disabled) {
            background-color: #475569;
            transform: scale(0.98);
        }

        .cell.x { color: var(--x-color); }
        .cell.o { color: var(--o-color); }
        
        .cell.winning {
            background-color: rgba(255, 255, 255, 0.1);
            animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }

        .reset-btn {
            background: linear-gradient(135deg, #3b82f6, #2563eb);
            color: white;
            border: none;
            padding: 0.75rem 2rem;
            font-size: 1.1rem;
            font-weight: 600;
            border-radius: 2rem;
            cursor: pointer;
            transition: all 0.2s ease;
            font-family: inherit;
            box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3);
        }

        .reset-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 15px -3px rgba(59, 130, 246, 0.4);
        }

        .reset-btn:active {
            transform: translateY(0);
        }
    </style>
</head>
<body>

<div class="game-container">
    <h1>Tic-Tac-Toe</h1>
    
    <div class="status">
        <?php if ($winner === 'Draw'): ?>
            It's a Draw!
        <?php elseif ($winner): ?>
            Winner: <span class="<?= strtolower($winner) ?>"><?= $winner ?></span>!
        <?php else: ?>
            Player <span class="<?= strtolower($turn) ?>"><?= $turn ?></span>'s Turn
        <?php endif; ?>
    </div>

    <form method="POST" action="">
        <div class="board">
            <?php for ($i = 0; $i < 9; $i++): ?>
                <?php
                    $isWinningCell = in_array($i, $winning_line) ? 'winning' : '';
                    $cellValue = $board[$i];
                    $cellClass = strtolower($cellValue);
                ?>
                <button type="submit" name="cell" value="<?= $i ?>" class="cell <?= $cellClass ?> <?= $isWinningCell ?>" <?= ($cellValue !== '' || $winner !== null) ? 'disabled' : '' ?>>
                    <?= $cellValue ?>
                </button>
            <?php endfor; ?>
        </div>
    </form>

    <form method="POST" action="">
        <button type="submit" name="reset" value="1" class="reset-btn">
            <?= $winner !== null ? 'Play Again' : 'Restart Game' ?>
        </button>
    </form>
</div>

</body>
</html>
