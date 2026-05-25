const MARCAS_CONOCIDAS = new Set([
  'ACURA', 'ALFA ROMEO', 'ASTON MARTIN', 'AUDI', 'BENTLEY', 'BMW', 'BUICK', 'CADILLAC',
  'CHEVROLET', 'CHRYSLER', 'CITROËN', 'DACIA', 'DAEWOO', 'DAIMLER', 'DODGE', 'FIAT',
  'FERRARI', 'FORD', 'GENESIS', 'GEELY', 'GMC', 'GREAT WALL', 'HONDA', 'HYUNDAI',
  'INFINITI', 'ISUZU', 'IVECO', 'JAGUAR', 'JEEP', 'JMC', 'KIA', 'LAMBORGHINI',
  'LANCIA', 'LAND ROVER', 'LEXUS', 'LIFAN', 'LINCOLN', 'LOTUS', 'MAHINDRA', 'MASERATI',
  'MAYBACH', 'MAZDA', 'MCLAREN', 'MERCEDES-BENZ', 'MG', 'MINI', 'MITSUBISHI', 'MORGAN',
  'NISSAN', 'OPEL', 'PAGANI', 'PEUGEOT', 'PONTIAC', 'PORSCHE', 'PROTON', 'RAM',
  'RENAULT', 'ROLLS-ROYCE', 'ROVER', 'SAAB', 'SEAT', 'SKODA', 'SMART', 'SSANGYONG',
  'SUBARU', 'SUZUKI', 'TATA', 'TESLA', 'TOYOTA', 'TRIUMPH', 'VAUXHALL', 'VOLKSWAGEN',
  'VOLVO', 'WULING', 'XPENG', 'ZEEKR'
])

export async function GET() {
  try {
    const response = await fetch('https://vpic.nhtsa.dot.gov/api/vehicles/GetAllMakes?format=json')
    const data = await response.json()
    
    const filtered = data.Results?.filter((item: any) => 
      item.Make_ID && 
      item.Make_Name && 
      MARCAS_CONOCIDAS.has(item.Make_Name.toUpperCase())
    ) || []
    
    const sorted = filtered.sort((a: any, b: any) => a.Make_Name.localeCompare(b.Make_Name))
    
    return Response.json({ Results: sorted })
  } catch (error) {
    console.error('Error fetching marcas:', error)
    return Response.json({ Results: [], error: 'Failed to fetch makes' }, { status: 500 })
  }
}
