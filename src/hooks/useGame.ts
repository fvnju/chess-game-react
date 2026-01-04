import { useState, useCallback, useMemo } from 'react';
import { Chess, type Move, type Square } from 'chess.js';

export interface PieceState {
  id: string;
  type: string;
  color: 'w' | 'b';
  square: Square;
}

// Initial Piece Setup
const getInitialPieces = (): PieceState[] => {
  const pieces: PieceState[] = [];
  const board = new Chess().board(); // Default board
  // Map counts for IDs
  const counts: Record<string, number> = {};
  
  board.forEach((row) => {
    row.forEach((cell) => {
      if (cell) {
        const key = `${cell.color}-${cell.type}`;
        counts[key] = (counts[key] || 0) + 1;
        pieces.push({
          id: `${key}-${counts[key]}`, // Stable ID e.g. w-p-1
          type: cell.type,
          color: cell.color,
          square: cell.square,
        });
      }
    });
  });
  return pieces;
};

// Logic to apply a move to the pieces array using Chess.js Move object details
const applyMoveToPieces = (currentPieces: PieceState[], move: Move): PieceState[] => {
  // 1. Find the moving piece details first (ID is stable)
  // We MUST capture the ID before we potentially filter the array, because filtering changes indices.
  const movingPieceSource = currentPieces.find((p) => p.square === move.from);
  if (!movingPieceSource) return currentPieces;

  let nextPieces = [...currentPieces];

  // 2. Handle Capture (remove piece at 'to' or en-passant)
  if (move.captured) {
    if (move.flags.includes('e')) {
       // En passant
       const capturedSquare = move.color === 'w' 
         ? `${move.to[0]}${parseInt(move.to[1]) - 1}` 
         : `${move.to[0]}${parseInt(move.to[1]) + 1}`;
       nextPieces = nextPieces.filter(p => p.square !== capturedSquare);
    } else {
       nextPieces = nextPieces.filter(p => p.square !== move.to);
    }
  }

  // 3. Find the moving piece in the potentially altered array using ID
  const pieceIndex = nextPieces.findIndex(p => p.id === movingPieceSource.id);
  if (pieceIndex === -1) return nextPieces; // Should not happen

  // 4. Move the piece
  const movingPiece = { ...nextPieces[pieceIndex] };
  movingPiece.square = move.to;
  
  // 5. Handle Promotion
  if (move.promotion) {
    movingPiece.type = move.promotion;
  }
  
  // Update array
  nextPieces[pieceIndex] = movingPiece;

  // 6. Handle Castling (Move the rook)
  if (move.flags.includes('k') || move.flags.includes('q')) {
    let rookFrom: Square | null = null;
    let rookTo: Square | null = null;
    
    if (move.color === 'w') {
      if (move.flags.includes('k')) { rookFrom = 'h1'; rookTo = 'f1'; }
      if (move.flags.includes('q')) { rookFrom = 'a1'; rookTo = 'd1'; }
    } else {
      if (move.flags.includes('k')) { rookFrom = 'h8'; rookTo = 'f8'; }
      if (move.flags.includes('q')) { rookFrom = 'a8'; rookTo = 'd8'; }
    }

    if (rookFrom && rookTo) {
      const rookIndex = nextPieces.findIndex(p => p.square === rookFrom);
      if (rookIndex !== -1) {
        nextPieces[rookIndex] = { ...nextPieces[rookIndex], square: rookTo };
      }
    }
  }

  return nextPieces;
};

export const useGame = () => {
  const [game] = useState(new Chess());
  const [, setFen] = useState(game.fen());
  const [history, setHistory] = useState<Move[]>([]);
  const [, setIsCheck] = useState(false);
  const [, setIsCheckmate] = useState(false);
  const [, setTurn] = useState<'w' | 'b'>('w');
  
  // Navigation state
  const [viewIndex, setViewIndex] = useState<number | null>(null);

  // Force update required because chess.js mutates its internal state
  const updateGameState = useCallback(() => {
    setFen(game.fen());
    setHistory(game.history({ verbose: true }));
    setIsCheck(game.inCheck());
    setIsCheckmate(game.isCheckmate());
    setTurn(game.turn());
  }, [game]);

  // Recalculate pieces when viewIndex or history changes
  // We need a stable visual state.
  // If viewIndex is null (live): pieces should be up to date with history.
  // If viewIndex is set: pieces should be re-calculated up to that point.
  
  // Actually, we can just use `useMemo` to derive `displayPieces` from `history` + `viewIndex`.
  // BUT we need `displayPieces` to have *stable objects* (identities) across renders so Framer Motion detects spacing changes.
  // `useMemo` preserves object references if inputs don't change.
  // But if history changes (new move), we need to append the move.
  // If we rebuild the whole array from scratch every time, references change? 
  // No, `getInitialPieces` returns new objects.
  // If we reduce from initial, we generate new objects every time.
  // We need to keep the SAME object for "w-p-1" if it hasn't changed?
  // Actually `layoutId` string is what matters for Framer Motion, not object reference!
  // So as long as `id` string is consistent, we are good!
  
  const displayPieces = useMemo(() => {
    let current = getInitialPieces();
    const movesToApply = viewIndex === null ? history : history.slice(0, viewIndex + 1);
    
    for (const move of movesToApply) {
      current = applyMoveToPieces(current, move);
    }
    return current;
  }, [history, viewIndex]);

  const makeMove = useCallback((from: Square, to: Square, promotion: string = 'q') => {
    // Prevent moves if we are viewing history
    if (viewIndex !== null) return false;

    try {
      const move = game.move({ from, to, promotion });
      if (move) {
        updateGameState();
        return true;
      }
    } catch (e) {
      // Invalid move
      return false;
    }
    return false;
  }, [game, updateGameState, viewIndex]);

  const resetGame = useCallback(() => {
    game.reset();
    updateGameState();
    setViewIndex(null);
  }, [game, updateGameState]);

  // Navigation functions
  const navigateHistory = useCallback((direction: 'back' | 'forward' | 'start' | 'end') => {
    const len = history.length;
    if (len === 0) return;
    
    let current = viewIndex === null ? len - 1 : viewIndex;
    
    if (direction === 'back') current = Math.max(-1, current - 1);
    if (direction === 'forward') current = Math.min(len - 1, current + 1);
    if (direction === 'start') current = -1;
    if (direction === 'end') current = len - 1;
    
    setViewIndex(current === len - 1 ? null : current);
  }, [history.length, viewIndex]);

  // Derived Game State for Display
  // If viewIndex is null, use `game`.
  // If viewIndex is set, create a temp game replay.
  const displayGame = useMemo(() => {
    if (viewIndex === null) return game;
    
    // Efficient replay?
    // Since we just need the board, we can use a new Chess instance.
    const tempGame = new Chess();
    // Replay moves up to viewIndex (inclusive)
    for (let i = 0; i <= viewIndex; i++) {
       // history[i] is the move object. We need the SAN or from/to
       const move = history[i];
       tempGame.move(move);
    }
    return tempGame;
  }, [game, viewIndex, history]);

  // When viewing history, checking logic might be different?
  // Use displayGame for rendering board.
  // BUT makeMove still uses `game` (and fails if viewIndex != null).

  return {
    game: displayGame, // Expose the display game as the main game object for Board to render
    actualGame: game,  // Expose actual game for logic if needed (e.g. checkmate of REAL game)
    fen: displayGame.fen(),
    turn: displayGame.turn(),
    isCheck: displayGame.inCheck(),
    isCheckmate: displayGame.isCheckmate(),
    isDraw: displayGame.isDraw(),
    isStalemate: displayGame.isStalemate(),
    isGameOver: displayGame.isGameOver(),
    history,
    makeMove,
    resetGame,
    navigateHistory,
    isViewingHistory: viewIndex !== null,
    viewIndex,
    totalMoves: history.length,
    pieces: displayPieces // Stable ID pieces
  };
};
