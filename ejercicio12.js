function findMutantByPower(mutants, power) {
  const foundMutants = mutants.filter((mutant) => mutant.power === power)

  if (foundMutants.length === 0) {
    return `No se encontró ningún mutante con el poder "${power}".`
  } else {
    const names = foundMutants.map((mutant) => mutant.name).join(', ')
    return `Mutante(s) encontrado(s) con el poder "${power}": ${names}.`
  }
}

const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
]

console.log(findMutantByPower(mutants, 'telepathy'))
console.log(findMutantByPower(mutants, 'invisibility'))
