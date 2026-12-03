import { IsNotEmpty, Matches } from 'class-validator';

const WHITESPACE: string = ' '
const REGEX_ARABIC_LETTER: string = "[\u0621-\u063A\u0641-\u064A]"

export class VehicleRegisterDto
{
    constructor(vehicleRegisterDto: VehicleRegisterDto) {
        this.licensePlate = vehicleRegisterDto.licensePlate;
        this.make = vehicleRegisterDto.make;
        this.model = vehicleRegisterDto.model;
        this.capacity = vehicleRegisterDto.capacity;
        this.color = vehicleRegisterDto.color;
    }
    
    @IsNotEmpty()
    @Matches(`[0-9]{2,4}(${WHITESPACE}${REGEX_ARABIC_LETTER}){2,4}`, 'u', {
        message: "Invalid License Plate Number"
    })
    licensePlate: string
    
    @IsNotEmpty()
    make: string
    
    @IsNotEmpty()
    model: string

    @IsNotEmpty()
    capacity: number
    
    @IsNotEmpty()
    color: string
}
