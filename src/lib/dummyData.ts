export const AIRPORTS = [
  { code: 'JFK', city: 'New York', name: 'John F. Kennedy International Airport' },
  { code: 'LAX', city: 'Los Angeles', name: 'Los Angeles International Airport' },
  { code: 'SFO', city: 'San Francisco', name: 'San Francisco International Airport' },
  { code: 'ORD', city: 'Chicago', name: "O'Hare International Airport" },
  { code: 'MIA', city: 'Miami', name: 'Miami International Airport' },
  { code: 'SEA', city: 'Seattle', name: 'Seattle-Tacoma International Airport' },
  { code: 'BOS', city: 'Boston', name: 'Logan International Airport' }
]

export type Flight = {
  id: string
  airline: string
  from: string
  to: string
  depart: string
  arrive: string
  duration: string
  price: string
  date: string
  stops?: number
}

export function generateMockFlights(from = 'JFK', to = 'LAX', dateIso?: string) : Flight[]{
  const base = dateIso ? new Date(dateIso) : new Date()
  return Array.from({length:6}).map((_,i)=>{
    const depHour = 6 + i*2
    const arrHour = depHour + 3 + (i%2)
    const depart = `${String(depHour).padStart(2,'0')}:00`
    const arrive = `${String(arrHour).padStart(2,'0')}:30`
    const price = 120 + i*40
    const stops = i % 3 // 0,1,2
    return {
      id: `FL${1000 + i}`,
      airline: ['American Airlines','Delta','United','Jetstream','Skylink','Nimbus'][i%6],
      from,
      to,
      depart,
      arrive,
      duration: `${arrHour-depHour}h 30m`,
      price: `$${price}`,
      date: base.toISOString(),
      stops
    }
  })
}
