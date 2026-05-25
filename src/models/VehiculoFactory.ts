import Vehiculo from './Vehiculo'
import VehiculoAgencia from './VehiculoAgencia'
import VehiculoUsado from './VehiculoUsado'

class VehiculoFactory {
  public crearVehiculo(
    tipo: string,
    marca: string,
    modelo: string,
    anio: number,
    cilindrada: number,
    kilometraje: number
  ): Vehiculo {
    if (tipo === '0km') {
      return new VehiculoAgencia(marca, modelo, anio, cilindrada)
    } else if (tipo === 'usado') {
      return new VehiculoUsado(marca, modelo, anio, cilindrada, kilometraje)
    }

    throw new Error(`Tipo de vehículo desconocido: ${tipo}`)
  }
}

export default VehiculoFactory
