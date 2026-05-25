export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const marca = searchParams.get('marca')
  const modelo = searchParams.get('modelo')

  if (!marca || !modelo) {
    return Response.json({ Results: [], error: 'Marca and modelo are required' }, { status: 400 })
  }

  try {
    const currentYear = new Date().getFullYear()
    const anos = []
    
    for (let year = currentYear; year >= 1990; year--) {
      anos.push({ Model_Year: year.toString() })
    }
    
    return Response.json({ Results: anos })
  } catch (error) {
    console.error('Error fetching anos:', error)
    return Response.json({ Results: [], error: 'Failed to fetch years' }, { status: 500 })
  }
}
