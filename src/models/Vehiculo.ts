abstract class Vehiculo {
  public marca: string
  public modelo: string
  public anio: number
  public cilindrada: number

  constructor(marca: string, modelo: string, anio: number, cilindrada: number) {
    this.marca = marca
    this.modelo = modelo
    this.anio = anio
    this.cilindrada = cilindrada
  }

  abstract obtenerFichaTecnica(): void
}

export default Vehiculo
