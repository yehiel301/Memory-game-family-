import './App.css'
import { useState, useEffect } from 'react'
import fa from "./assets/fam.jpg"
import aa from "./assets/aa.jpg"
import bb from "./assets/bb.jpg"
import dd from "./assets/dd.jpg"
import ee from "./assets/ee.jpg"

function App() {
    const family = [aa, bb, dd, ee]
    const [cards, setCards] = useState([])
    const [fliped, setFliped] = useState([])
    const [matches, setMatches] = useState([])
    const [move, setMove] = useState(0)
    const [gameWon, setGameWon] = useState(false)

    useEffect(() => {
        initalizGame()
    }, [])

    const initalizGame = () => {
        const shuffleCards = [...family, ...family]
            .sort(() => Math.random() - 0.5)
            .map((family, index) => ({ id: index, family }))

        setCards(shuffleCards)
        setFliped([])
        setMatches([])
        setMove(0)
        setGameWon(false)
    }

    useEffect(() => {
        if (fliped.length === 2) {
            setMove(m => m + 1)
            const [firstCard, secondCard] = fliped

            if (cards[firstCard].family === cards[secondCard].family) {
                setMatches(m => {
                    const updated = [...m, firstCard, secondCard]
                    if (updated.length === cards.length) {
                        setTimeout(() => setGameWon(true), 500)
                    }
                    return updated
                })
                setFliped([])
            } else {
                setTimeout(() => setFliped([]), 800)
            }
        }
    }, [fliped, cards])

    const handleCardClick = (index) => {
        if (fliped.length === 2 || fliped.includes(index) || matches.includes(index)) return
        setFliped(f => [...f, index])
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-100 via-rose-200 to-orange-300 p-8 flex flex-col items-center justify-center gap-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-rose-800 mb-2">My Family Game</h1>
                <p className="text-rose-700 mb-2">Moves: {move}</p>
                <button
                    onClick={initalizGame}
                    className="bg-rose-600 text-white px-4 py-2 rounded font-bold hover:bg-rose-700 hover:scale-110 transition"
                >
                    Reset
                </button>
            </div>

            <div className="grid grid-cols-4 gap-4">
                {cards.map((card, index) => {
                    const isFlipped = fliped.includes(index) || matches.includes(index)

                    return (
                        <div
                            key={card.id}
                            onClick={() => handleCardClick(index)}
                            className="w-32 h-32 cursor-pointer transition-transform duration-300 hover:scale-95"
                        >
                            <div
                                className={`w-full h-full rounded-xl flex items-center justify-center transition-all duration-300
                                ${isFlipped ? 'bg-white shadow-xl' : 'bg-rose-400 shadow-md'}`}
                            >
                                <img
                                    src={isFlipped ? card.family : fa}
                                    alt="familyPic"
                                    className="w-full h-full object-cover rounded-xl"
                                />
                            </div>
                        </div>
                    )
                })}
            </div>

            {gameWon && (
                <div className="text-2xl font-bold text-rose-800">
                    🎉 You won! 🎉
                </div>
            )}
        </div>
    )
}

export default App
