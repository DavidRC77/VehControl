export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const marca = searchParams.get('marca')

  if (!marca) {
    return Response.json({ Results: [], error: 'Marca is required' }, { status: 400 })
  }

  try {
    const response = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/${marca}?format=json`)
    const data = await response.json()
    
    const filtered = data.Results?.filter((item: any) => item.Model_ID && item.Model_Name) || []
    const sorted = filtered.sort((a: any, b: any) => a.Model_Name.localeCompare(b.Model_Name))
    
    return Response.json({ Results: sorted })
  } catch (error) {
    console.error('Error fetching modelos:', error)
    return Response.json({ Results: [], error: 'Failed to fetch models' }, { status: 500 })
  }
}
