import React, { useState, useEffect } from 'react';

const Dashboard: React.FC = () => {
  // Initialize state from localStorage or set default values
  const [teamLeft, setTeamLeft] = useState<string>(
    localStorage.getItem('teamLeft') || 'Team A'
  );
  const [teamRight, setTeamRight] = useState<string>(
    localStorage.getItem('teamRight') || 'Team B'
  );
  const [scoreLeft, setScoreLeft] = useState<number>(
    parseInt(localStorage.getItem('scoreLeft') || '0', 10)
  );
  const [scoreRight, setScoreRight] = useState<number>(
    parseInt(localStorage.getItem('scoreRight') || '0', 10)
  );
  const [timer, setTimer] = useState<number>(
    parseInt(localStorage.getItem('timer') || '0', 10)
  );
  const [gameType, setGameType] = useState<string>(
    localStorage.getItem('gameType') || 'normal'
  );
  const [isGameStarted, setIsGameStarted] = useState<boolean>(
    localStorage.getItem('isGameStarted') === 'true'
  );
  const [currentService, setCurrentService] = useState<'left' | 'right'>(
    (localStorage.getItem('currentService') as 'left' | 'right') || 'left'
  );

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('teamLeft', teamLeft);
    localStorage.setItem('teamRight', teamRight);
    localStorage.setItem('scoreLeft', scoreLeft.toString());
    localStorage.setItem('scoreRight', scoreRight.toString());
    localStorage.setItem('timer', timer.toString());
    localStorage.setItem('gameType', gameType);
    localStorage.setItem('isGameStarted', isGameStarted.toString());
    localStorage.setItem('currentService', currentService);
  }, [teamLeft, teamRight, scoreLeft, scoreRight, timer, gameType, isGameStarted, currentService]);

  useEffect(() => {
    if (isGameStarted) {
      const interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isGameStarted]);

const handleWin = (team: 'left' | 'right'): void => {
  if (gameType === 'normal') {
    // Normal game (played to 15 points)
    if (team === "left") {
      // If Team A is serving and wins, they continue to serve
      if (currentService === 'left') {
        setScoreLeft(scoreLeft + 1);
        // If Team A reaches 15 points, the game ends (or you can stop the game here)
        if (scoreLeft + 1 >= 15) {
          alert("Team A wins the game!");
          resetGame();  // Reset game after win
        }
      }
    } else {
      // Team B wins the point
      if (currentService === 'left') {
        setCurrentService('right');  // Switch service to Team B
      }
      setScoreRight(scoreRight + 1);
      // If Team B reaches 15 points, the game ends
      if (scoreRight + 1 >= 15) {
        alert("Team B wins the game!");
        resetGame();  // Reset game after win
      }
    }
  } else if (gameType === 'national') {
    // National game (played to 21 points)
    if (team === "left") {
      // If Team A is serving and wins, they continue to serve
      if (currentService === 'left') {
        setScoreLeft(scoreLeft + 1);
        // If Team A reaches 21 points, the game ends (or you can stop the game here)
        if (scoreLeft + 1 >= 21) {
          alert("Team A wins the game!");
          resetGame();  // Reset game after win
        }
      } else {
        // If Team A loses the point, service switches to Team B
        setCurrentService('right');
      }
    } else {
      // Team B wins the point
      if (currentService === 'left') {
        setCurrentService('right');  // Switch service to Team B
      }
      setScoreRight(scoreRight + 1);
      // If Team B reaches 21 points, the game ends
      if (scoreRight + 1 >= 21) {
        alert("Team B wins the game!");
        resetGame();  // Reset game after win
      }
    }
  }
};



  const handleServiceChange = (): void => {
    setCurrentService(currentService === 'left' ? 'right' : 'left');
  };

  const resetGame = (): void => {
    setScoreLeft(0);
    setScoreRight(0);
    setTimer(0);
    setIsGameStarted(false);
  };

  const handleStartGame = (): void => {
    setIsGameStarted(true);
  };

    // Format timer in mm:ss or hh:mm:ss format
    const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);  // Calculate hours
    const minutes = Math.floor((seconds % 3600) / 60);  // Calculate minutes
    const remainingSeconds = seconds % 60;    // Calculate remaining seconds

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    };


  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center py-8 px-4">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-lg relative">
        
        {/* Header with Reset Button near the top right */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold text-center text-gray-800 flex-1">Sepak Takraw Mark Counter</h1>
          
          {/* Reset Button near the header */}
         <button 
            onClick={resetGame} 
            className={`absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 focus:outline-none ${!isGameStarted && 'cursor-not-allowed opacity-50'}`}
            disabled={!isGameStarted}  // Disable Reset button if game hasn't started
            >
            <i className="fas fa-sync-alt"></i> {/* FontAwesome Reset Icon */}
            </button>
        </div>

        {/* Team Name Inputs */}
        <div className="mb-4 flex justify-between">
          <input 
            type="text" 
            value={teamLeft} 
            onChange={(e) => setTeamLeft(e.target.value)} 
            placeholder="Left Team Name" 
            className="px-4 py-2 w-1/2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isGameStarted}  // Disable input if game has started
          />
          <input 
            type="text" 
            value={teamRight} 
            onChange={(e) => setTeamRight(e.target.value)} 
            placeholder="Right Team Name" 
            className="px-4 py-2 w-1/2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isGameStarted}  // Disable input if game has started
          />
        </div>

{/* Game Type Dropdown */}
<div className="mb-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 md:space-x-4">
  <h2 className="text-xl font-medium text-gray-700">
    Game Type: {gameType.charAt(0).toUpperCase() + gameType.slice(1)}
  </h2>

  {!isGameStarted && (
    <div className="relative w-full md:w-1/3">
      <select
        value={gameType}
        onChange={(e) => setGameType(e.target.value)}
        className="appearance-none px-4 py-3 w-full bg-white border border-gray-300 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all"
        disabled={isGameStarted}  // Disable dropdown if game has started
      >
        <option value="national">National</option>
        <option value="normal">Normal</option>
      </select>
      {/* Custom arrow icon */}
      <div className="absolute top-0 right-0 flex items-center justify-center h-full pr-3 pointer-events-none">
        <i className="fas fa-caret-down text-gray-500"></i> {/* Dropdown Arrow Icon */}
      </div>
    </div>
  )}
</div>



        {/* Scoreboard */}
        <div className="mb-6 text-center">
          <div className="flex justify-center items-center space-x-12">
            {/* Left Team */}
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                <i className="fas fa-trophy text-xl mr-2"></i> {/* Trophy Icon */}
                {teamLeft}
              </div>
              <div className="text-6xl font-bold text-blue-600">{scoreLeft}</div>
            </div>

            {/* VS */}
            <div className="text-3xl font-semibold text-gray-700">VS</div>

            {/* Right Team */}
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold text-pink-600 mb-2">
                <i className="fas fa-trophy text-xl mr-2"></i> {/* Trophy Icon */}
                {teamRight}
              </div>
              <div className="text-6xl font-bold text-pink-600">{scoreRight}</div>
            </div>
          </div>
        </div>

        {/* Service Toggle */}
        <div className="mb-6 text-center">
          <div 
            className={`relative inline-flex items-center justify-between w-full px-4 py-2 border rounded-full cursor-pointer transition-all ${currentService === 'left' ? 'bg-gradient-to-r from-pink-500 to-red-500' : 'bg-gradient-to-r from-blue-500 to-indigo-500'}`}
            onClick={handleServiceChange}
          >
            <span className="w-1/2 text-center text-xl font-semibold text-white flex items-center justify-center">
              <i className="fas fa-flag mr-2"></i> {/* Example icon for Left Team */}
              {teamLeft}
            </span>
            <span className="w-1/2 text-center text-xl font-semibold text-white flex items-center justify-center">
              <i className="fas fa-flag-checkered mr-2"></i> {/* Example icon for Right Team */}
              {teamRight}
            </span>
            <div 
              className={`absolute top-0 left-0 w-1/2 h-full bg-white rounded-full transition-transform ${currentService === 'left' ? 'transform translate-x-0' : 'transform translate-x-full'}`}
            />
          </div>
        </div>

        {/* Win Buttons */}
        <div className="flex justify-evenly mb-6">
          <button 
            onClick={() => handleWin("left")} 
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg w-1/3 hover:from-blue-600 hover:to-indigo-600 focus:outline-none transition-all transform hover:scale-105"
          >
            <i className="fas fa-trophy mr-2"></i> {/* Trophy Icon */}
            {teamLeft} Wins
          </button>
          <button 
            onClick={() => handleWin("right")} 
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg w-1/3 hover:from-pink-600 hover:to-red-600 focus:outline-none transition-all transform hover:scale-105"
          >
            <i className="fas fa-trophy mr-2"></i> {/* Trophy Icon */}
            {teamRight} Wins
          </button>
        </div>

        {/* Timer and Start Game */}
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold text-gray-700">Timer: {formatTime(timer)}</h3>
          <button 
            onClick={handleStartGame} 
            className="px-8 py-3 bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-full w-full mt-4 hover:from-green-500 hover:to-blue-600 focus:outline-none transform transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center"
          >
            <i className="fas fa-play mr-2"></i> {/* Play Icon */}
            Start Game
          </button>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
