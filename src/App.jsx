import { useState, useRef } from 'react'
import { RadarChart } from '@mui/x-charts'

import { Search, RefreshCw } from 'lucide-react'

import './App.css'
import { useEffect } from 'react';

function App() {

  const nameSelect = useRef(null);
  const [monsterName, setMonsterName] = useState(null);
  const [monster, setMonster] = useState(null);
  const [monsterStats, setMonsterStats] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const pokemonTypes =
  {
    normal: "bg-gray-400",
    fire: "bg-red-400",
    water: "bg-blue-400",
    electric: "bg-yellow-400",
    grass: "bg-green-400",
    ice: "bg-lightblue-400",
    fighting: "bg-brown-400",
    poison: "bg-purple-400",
    ground: "bg-sienna-400",
    flying: "bg-skyblue-400",
    psychic: "bg-pink-400",
    bug: "bg-olive-400",
    rock: "bg-darkgray-400",
    ghost: "bg-indigo-400",
    dragon: "bg-darkblue-400",
    dark: "bg-black-400",
    steel: "bg-silver-400",
    fairy: "bg-magenta-400"
  };

  const [pokemonType, setPokemonType] = useState(null)


  useEffect(() => {

    const loadMonster = async (monsterName) => {

      clear();

      if (!monsterName) return

      setIsLoading(true)

      try {

        const [monsterData] = await Promise.all([

          httpRequest(monsterName)


        ]);

        setMonster(monsterData)

      } catch (err) {

        console.log(err)


      }

      setIsLoading(false)

    }


    loadMonster(monsterName);

  }, [monsterName]);

  useEffect(() => {

    if (!monster) return

    const { stats, types } = monster

    let color = pokemonTypes[types[0].type.name];
    let name = types[0].type.name;

    setPokemonType({ color, name })

    setMonsterStats({
      hp: stats[0].base_stat,
      attack: stats[1].base_stat,
      defense: stats[2].base_stat,
      special_atack: stats[3].base_stat,
      special_defense: stats[4].base_stat,
      speed: stats[5].base_stat

    });


    cry();


  }, [monster]);


  const httpRequest = async (monster) => {

    let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${monster}`);

    return await response.json();

  }

  const handleSubmit = (e) => {

    e.preventDefault();

    setMonsterName(nameSelect.current.value)

  }

  const clear = () => {

    setMonster(null);
    setMonsterName(null);
    setMonsterStats(null);
    setPokemonType(null);

    nameSelect.current.value = ""



  }

  const cry = () => {

    if (!monster) return

    let audio = new Audio(monster.cries.latest);
    audio.play();

  }

  return (
    <>

      <div className="container m-8">

        <div className="flex flex-col content-center items-center gap-2">

          <div className="title mb-10">
            <h1 className="text-4xl">Poké-Finder</h1>
          </div>

          <div className="flex flex-col border border-purple-300 rounded-xl p-2 w-md shadow-lg bg-white">

            <form onSubmit={handleSubmit} className='flex flex-row justify-center content-center'>

              <div className="flex">
                <div className="control">

                  <input required className="border border-purple-200 pl-4 h-8 hover:border-purple-300 focus:border-purple-300" placeholder="type a pokémon name" ref={nameSelect} />

                </div>

                <div className="control">
                  <button className="
                    pl-2
                    pr-2
                    rounded-sm
                    border
                    text-white 
                    hover:border-transparent 
                    hover:bg-purple-600 
                    hover:text-white
                    cursor-pointer
                    bg-purple-400
                    h-8"

                    title="Search"
                    type="submit"><Search size={16} /></button>

                  <button

                    className="
                    pl-2
                    pr-2
                    rounded-sm
                    border
                    text-white 
                    hover:border-transparent 
                    hover:bg-purple-600 
                    hover:text-white
                    cursor-pointer
                    bg-purple-400
                    h-8"

                    type="button"

                    title="Clear"

                    onClick={() => clear()}

                  ><RefreshCw size={16} /></button>

                </div>

              </div>

            </form>
          </div>
          {/* </div>
          <div className="column"> */}
          {monster &&

            <div className="flex flex-col border border-purple-300 rounded-xl p-2 w-md shadow-lg bg-white">
              <div className="relative">

                <div className="flex mt-5 ">

                  <div className="flex">
                    <div >
                      <img className="scale-100" src={monster.sprites.front_default} alt="Description" />
                    </div>
                    <div className='content-center'>
                      <p className="text-lg text-shadow-md font-semibold">{monster.name}</p>

                    </div>
                  </div>


                  {/* <div className="flex items-center justify-around w-50">
                    <audio controls autoPlay >
                      <source src={monster.cries.latest} type="audio/ogg" />
                    </audio>
                  </div> */}
                </div>

                <p className="
                text-white
                title is-4 
                font-semibold bg-purple-400 rounded-sm 
                pl-2 pr-2 absolute right-2 top-2">Nº {monster.id}</p>

                {pokemonType && (<p className={`text-white title is-4 
                  font-semibold ${pokemonType.color} 
                  rounded-sm pl-2 pr-2 absolute right-2 top-10 `}>{pokemonType.name}</p>)}

              </div>
              <hr className="border-purple-300" />

              <div className="p-5">
                <h2 className="text-center mb-4 font-bold">STATS</h2>
                <div className='bg-gray-100 rounded-xl p-4 border border-gray-300 inset-shadow-sm '>
                  {monsterStats &&


                    <RadarChart
                      height={300}
                      series={[{
                        label: monsterName,
                        data: [
                          monsterStats.hp,
                          monsterStats.attack,
                          monsterStats.defense,
                          monsterStats.special_atack,
                          monsterStats.special_defense,
                          monsterStats.speed
                        ]
                      }]}
                      radar={{
                        max: 200,
                        metrics: ['HP', 'ATTACK', 'DEFENSE', 'SPA', 'SPD', 'SPEED'],
                      }}
                    />
                  }
                </div>
              </div>
            </div>
          }

        </div>
      </div>

      {isLoading && <div className='flex items-center justify-center relative'><div className="loader "></div></div>}

    </>
  )
}

export default App
