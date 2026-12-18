// Mock de salas contendo diferentes cenários para teste
const rooms = [
  {
    "ID": "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    "number": 101,
    "floor": "1",
    "capacity": 6,
    "openHour": "08:00:00",
    "closeHour": "18:00:00",
    "status": "AVAILABLE"
  },
  {
    "ID": "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    "number": 102,
    "floor": "1",
    "capacity": 10,
    "openHour": "08:00:00",
    "closeHour": "22:00:00",
    "status": "AVAILABLE"
  },
  {
    "ID": "cccccccc-cccc-cccc-cccc-cccccccccccc",
    "number": 201,
    "floor": "2",
    "capacity": 15,
    "openHour": "09:00:00",
    "closeHour": "20:00:00",
    "status": "AVAILABLE"
  },
  {
    "ID": "dddddddd-dddd-dddd-dddd-dddddddddddd",
    "number": 202,
    "floor": "2",
    "capacity": 20,
    "openHour": "08:00:00",
    "closeHour": "22:00:00",
    "status": "AVAILABLE"
  },
  {
    "ID": "eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee",
    "number": 301,
    "floor": "3",
    "capacity": 12,
    "openHour": "08:00:00",
    "closeHour": "18:00:00",
    "status": "AVAILABLE"
  },
  {
    "ID": "ffffffff-ffff-ffff-ffff-ffffffffffff",
    "number": 302,
    "floor": "3",
    "capacity": 8,
    "openHour": "09:00:00",
    "closeHour": "17:00:00",
    "status": "MAINTENANCE"
  },
  {
    "ID": "11111111-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    "number": 401,
    "floor": "4",
    "capacity": 25,
    "openHour": "07:00:00",
    "closeHour": "22:00:00",
    "status": "AVAILABLE"
  },
  {
    "ID": "22222222-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    "number": 402,
    "floor": "4",
    "capacity": 4,
    "openHour": "08:00:00",
    "closeHour": "18:00:00",
    "status": "INACTIVE"
  },
  {
    "ID": "33333333-cccc-cccc-cccc-cccccccccccc",
    "number": 501,
    "floor": "5",
    "capacity": 30,
    "openHour": "08:00:00",
    "closeHour": "22:00:00",
    "status": "AVAILABLE"
  },
  {
    "ID": "44444444-dddd-dddd-dddd-dddddddddddd",
    "number": 502,
    "floor": "5",
    "capacity": 10,
    "openHour": "10:00:00",
    "closeHour": "19:00:00",
    "status": "MAINTENANCE"
  }
]

export {rooms}
