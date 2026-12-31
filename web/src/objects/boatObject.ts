// Array of possible values to allow iterating over later when selecting one
export const statusValues = ["functional", "under_maintenance", "retired"] as const;
//[number] enforces that the type is an element of the array not a String[] itself
type EquipmentStatus = (typeof statusValues)[number];

export const equipments = (["boat", "blade", "gym"]) as const;
type EquipmentType = (typeof equipments)[number];

export const steers = (["coxed", "hand", "foot"]) as const;
type SteeringTypes = (typeof steers)[number][]; //array of the strings found in steers

export const rigging = (["scull", "sweep"]) as const;
type RiggingType = (typeof rigging)[number];

export interface Boat {
  equipment_id: number;
  name: string;
  locked: boolean;
  additional_info: string;
  status: EquipmentStatus;
  times_booked: number;
  times_cancelled: number;
  category: EquipmentType;
  steering_mode : SteeringTypes;
  seats : number;
  average_crew_weight : number;
  boat_weight: number;
  last_rigged_as: RiggingType;
}


export function boatType(seats: number): string {
  let type: string = "";
  if (seats == 1) { // if single has to be scull
    type += "1x";
  } else if (seats == 8) {
    type += "8+";
  } else {
    type += seats.toString() + "x, " + seats.toString() + "+, " + seats.toString() + "-";
  }
  return type;
}
