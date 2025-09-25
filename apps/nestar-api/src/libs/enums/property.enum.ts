import { registerEnumType } from '@nestjs/graphql';

export enum PropertyType {
	GENESIS = 'GENESIS',
	FERRARI = 'FERRARI',
	LAMBORGHINI = 'LAMBORGHINI',
	BENTLEY = 'BENTLEY',
	MASERATI = 'MASERATI',
	HYUNDAI = 'HYUNDAI',
	LEXUS = 'LEXUS',
	LANDROVER = 'LANDROVER',
	FORD = 'FORD',
	CADILAC = 'CADILAC',
	JAGUAR = 'JAGUAR',
	ROLLSROYCE = 'ROLLSROYCE',
	PORSCHE = 'PORSCHE',
	BUGATTI = 'BUGATTI',
	KIA = 'KIA',
	MERCEDECBENZ = 'MERCEDECBENZ',
	BMW = 'BMW',
	ASTONMARTIN = 'ASTONMARTIN',
	HUMMER = 'HUMMER',
}
registerEnumType(PropertyType, {
	name: 'PropertyType',
});

export enum PropertyStatus {
	ACTIVE = 'ACTIVE',
	SOLD = 'SOLD',
	DELETE = 'DELETE',
}
registerEnumType(PropertyStatus, {
	name: 'PropertyStatus',
});

export enum PropertyLocation {
	ELECTRIC = 'ELECTRIC',
	GASOLINE = 'GASOLINE',
	HYBRID = 'HYBRID',
	DIESEL = 'DIESEL',
}
registerEnumType(PropertyLocation, {
	name: 'PropertyLocation',
});
