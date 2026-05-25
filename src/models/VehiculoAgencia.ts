import Vehiculo from './Vehiculo'

class VehiculoAgencia extends Vehiculo {
  obtenerFichaTecnica() {
    return {
      marca: this.marca,
      modelo: this.modelo,
      anio: this.anio,
      cilindrada: this.cilindrada,
      condicion: '0km'
    }
  }
}

export default VehiculoAgencia
