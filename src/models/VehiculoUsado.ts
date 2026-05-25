import Vehiculo from './Vehiculo'

class VehiculoUsado extends Vehiculo {
  public kilometrajeActual: number

  constructor(marca: string, modelo: string, anio: number, cilindrada: number, kilometrajeActual: number) {
    super(marca, modelo, anio, cilindrada)
    this.kilometrajeActual = kilometrajeActual
  }

  obtenerFichaTecnica() {
    return {
      marca: this.marca,
      modelo: this.modelo,
      anio: this.anio,
      cilindrada: this.cilindrada,
      kilometrajeActual: this.kilometrajeActual
    }
  }
}

export default VehiculoUsado
