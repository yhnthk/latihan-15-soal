//perpustakaan
// class Book {
//     constructor(title, author) {
//         this.title = title;
//         this.author = author;
//     }
//     info() {
//         console.log(`judul: ${this.title}, penulis: ${this.author}`);
//     }
// }

// class Ebook extends Book {
//     #filesize = 0;

//     constructor(title,author, filesize) {
//         super(title, author);
//         this.filesize = filesize;
//     }
//     info() {
//         console.log(`judul: ${this.title}, penulis: ${this.author}, ukuran file: ${this.filesize}MB`);
//     }
// }
//     const e = new Book("belajar js", "budi");
//     e.info();
//     const p = new Ebook("idk", "yee", 2);
//     p.info();




//reservasi hotel
// class HotelRoom{
//     #isBooked = false;
//     bookroom() {
//         this.#isBooked = true;
//     }
//     checkstatus() {
//         console.log(` ${this.#isBooked} ? "dipesan" : "tersedia"`)
//     }
// }
//  const a = new HotelRoom();
//     a.bookroom();
//     a.checkstatus();
//     a.bookroom();




// e commerce
// class Product {
//     constructor(name) {
//         this.name = name;
//     }
//     display() {
//         console.log(`Produk: ${this.name}`);
//     }
// }

// class Clothing extends Product {
//     constructor(name, size) {
//         super(name);
//         this.size = size;
//     }
//     display() {
//         console.log(`Produk: ${this.name}, Ukuran: ${this.size}`);
//     }
// }

// const p1 = new Product("Sepatu");
// p1.display();

// const c1 = new Clothing("Kaos", "L");
// c1.display();




//tiket konser
// class Ticket {
//     constructor(event, price) {
//         this.event = event;
//         this.price = price;
//     }
//     printTicket() {
//         console.log(`Event: ${this.event}, Harga: ${this.price}`);
//     }
// }

// class VIPTicket extends Ticket {
//     printTicket() {
//         console.log(`Event: ${this.event}, Harga: ${this.price} (VIP)`);
//     }
// }

// function buatTiket(event, price) {
//     if (price > 100000) {
//         return new VIPTicket(event, price);
//     } else {
//         return new Ticket(event, price);
//     }
// }

// const tiket1 = buatTiket("Konser Musik", 75000);
// tiket1.printTicket();

// const tiket2 = buatTiket("Konser Jazz", 150000);
// tiket2.printTicket();




//energi hewan
// class Animal {
//     #energy = 0;

//     getEnergy() {
//         return this.#energy;
//     }

//     eat(amount) {
//         this.#energy += amount;
//         if (this.#energy > 100) this.#energy = 100;
//         console.log(`Energi setelah makan: ${this.#energy}`);
//     }

//     sleep(time) {
//         this.#energy += time * 2;
//         if (this.#energy > 100) this.#energy = 100;
//         console.log(`Energi setelah tidur: ${this.#energy}`);
//     }
// }

// class Dog extends Animal {
//     eat(amount) {
//         let extra = Math.round(amount * 1.5);
//         super.eat(extra);
//     }
// }
// const dog = new Dog();
// dog.eat(10);
// dog.sleep(5);



//REKENING DENGAN PEMBATASAN PENARIKAN
// class Account {
//     #balance = 0;

//     deposit(amount) {
//         if (amount > 0) {
//             this.#balance += amount;
//         }
//     }

//     withdraw(amount) {
//         if (amount > 0 && this.#balance - amount >= 0) {
//             this.#balance -= amount;
//         } else {
//             console.log("Penarikan ditolak: saldo tidak cukup.");
//         }
//     }

//     getBalance() {
//         return this.#balance;
//     }
// }

// class SavingsAccount extends Account {
//     withdraw(amount) {
//         if (amount > this.getBalance() * 0.5) {
//             console.log("Penarikan ditolak: tidak boleh lebih dari 50% saldo.");
//         } else {
//             super.withdraw(amount);
//         }
//     }
// }
// const acc = new Account();
// acc.deposit(1000);
// acc.withdraw(500);
// console.log(acc.getBalance());

// const sav = new SavingsAccount();
// sav.deposit(1000);
// sav.withdraw(600);
// sav.withdraw(400);
// console.log(sav.getBalance());




//kecepatan kendaraan
// class Vehicle {
//     #speed = 0;

//     getSpeed() {
//         return this.#speed;
//     }

//     accelerate(amount) {
//         this.#speed += amount;
//         if (this.#speed > 180) this.#speed = 180;
//         if (this.#speed < 0) this.#speed = 0;
//     }

//     brake(amount) {
//         this.#speed -= amount;
//         if (this.#speed < 0) this.#speed = 0;
//     }
// }

// class Car extends Vehicle {
//     accelerate(amount) {
//         console.log("Car accelerating");
//         super.accelerate(amount);
//     }
// }

// const myCar = new Car();
// myCar.accelerate(50);
// console.log(myCar.getSpeed());
// myCar.brake(20);
// console.log(myCar.getSpeed());




//manajemen karyawan remote
// class Employee {
//     #workingHours = 0;

//     logHours(hours) {
//         this.#workingHours += hours;
//         console.log(`Total jam kerja: ${this.#workingHours}`);
//     }

//     getWorkingHours() {
//         return this.#workingHours;
//     }
// }

// class RemoteEmployee extends Employee {
//     logHours(hours) {
//         if (hours > 8) {
//             console.log("Exceeded daily work limit");
//         } else {
//             super.logHours(hours);
//         }
//     }
// }

// const emp = new Employee();
// emp.logHours(5);

// const remote = new RemoteEmployee();
// remote.logHours(7);
// remote.logHours(10);



//pesawat dan jet
// class Airplane {
//     #altitude = 0;

//     getAltitude() {
//         return this.#altitude;
//     }

//     ascend(meters) {
//         this.#altitude += meters;
//         if (this.#altitude > 12000) this.#altitude = 12000;
//         if (this.#altitude < 0) this.#altitude = 0;
//         console.log(`Ketinggian sekarang: ${this.#altitude} meter`);
//     }

//     descend(meters) {
//         this.#altitude -= meters;
//         if (this.#altitude < 0) this.#altitude = 0;
//         console.log(`Ketinggian sekarang: ${this.#altitude} meter`);
//     }
// }

// class Jet extends Airplane {
//     ascend(meters) {
//         super.ascend(meters * 2);
//     }
// }

// const pesawat = new Airplane();
// pesawat.ascend(5000);
// pesawat.descend(2000);

// const jet = new Jet();
// jet.ascend(4000);
// jet.ascend(3000);



//sistem parkir otomatis
// class ParkingSpot {
//     #isOccupied = false;

//     occupy() {
//         if (!this.#isOccupied) {
//             this.#isOccupied = true;
//             console.log("Spot occupied");
//         } else {
//             console.log("Spot already occupied");
//         }
//     }

//     vacate() {
//         if (this.#isOccupied) {
//             this.#isOccupied = false;
//             console.log("Spot vacated");
//         } else {
//             console.log("Spot already vacant");
//         }
//     }

//     isOccupied() {
//         return this.#isOccupied;
//     }
// }

// class ElectricParkingSpot extends ParkingSpot {
//     occupy(carType) {
//         if (carType !== "electric") {
//             console.log("Only electric cars allowed");
//         } else {
//             super.occupy();
//         }
//     }
// }
// const spot1 = new ParkingSpot();
// spot1.occupy();
// spot1.vacate();

// const eSpot = new ElectricParkingSpot();
// eSpot.occupy("diesel");
// eSpot.occupy("electric");


//sistem login aplikasi
// class User {
//     #password;
//     constructor(password) {
//         this.#password = password;
//     }

//     checkPassword(input) {
//         if (input === this.#password) {
//             console.log("Benar");
//         } else {
//             console.log("Salah");
//         }
//     }
// }
// const user1 = new User("rahasia123");
// user1.checkPassword("rahasia123");
// user1.checkPassword("password");



//sistem kendaraan
// class Vehicle {
//     move() {
//         console.log("Kendaraan bergerak");
//     }
// }

// class Car extends Vehicle {
//     move() {
//         console.log("Mobil berjalan di jalan raya");
//     }
// }

// class Boat extends Vehicle {
//     move() {
//         console.log("Perahu berlayar di laut");
//     }
// }
// const v = new Vehicle();
// v.move();
// const c = new Car();
// c.move();
// const b = new Boat();
// b.move();


//sistem pesanan makanan
// class Order {
//     #status = "Pending";

//     get status() {
//         return this.#status;
//     }

//     set status(newStatus) {
//         if (newStatus === "Delivered" || newStatus === "Cancelled") {
//             this.#status = newStatus;
//         } else {
//             console.log("Status tidak valid. Hanya bisa diubah ke 'Delivered' atau 'Cancelled'.");
//         }
//     }
// }
// const order1 = new Order();
// console.log(order1.status); 
// order1.status = "Delivered";
// console.log(order1.status);
// order1.status = "Processing";
// console.log(order1.status);



//sistem pembayaran error :(
// class Payment {
//     #amount;
//     constructor(amount) {
//         this.#amount = amount;
//     }

//     process() {
//         console.log(`Memproses pembayaran sebesar ${this.#amount}`);
//     }
// }

// class CreditCardPayment extends Payment {
//     process() {
//         console.log(`Memproses pembayaran kartu kredit sebesar ${this.#amount}`);
//     }
// }
// class Payment {
//     #amount;
//     constructor(amount) {
//         this.#amount = amount;
//     }

//     get amount() {
//         return this.#amount;
//     }

//     process() {
//         console.log(`Memproses pembayaran sebesar ${this.#amount}`);
//     }
// }

// class CreditCardPayment extends Payment {
//     process() {
//         console.log(`Memproses pembayaran kartu kredit sebesar ${this.amount}`);
//     }
// }
// const bayar1 = new Payment(50000);
// bayar1.process();
// const bayar2 = new CreditCardPayment(100000);
// bayar2.process();



//akun premium
class Account {
    #balance = 0;

    showBalance() {
        console.log(`Saldo anda adalah: ${this.#balance}`);
    }
}

class PremiumAccount extends Account {
    showBalance() {
        console.log(`Saldo anda adalah: ${this.balance} (Akun Premium)`);
    }

    get balance() {
        return super['#balance'] ?? 0;
    }
}

class Akun {
    #balance = 0;

    get balance() {
        return this.#balance;
    }

    showBalance() {
        console.log(`Saldo anda adalah: ${this.#balance}`);
    }
}

class PremiumAccount extends Account {
    showBalance() {
        console.log(`Saldo anda adalah: ${this.balance} (Akun Premium)`);
    }
}

const akunBiasa = new Akun();
akunBiasa.showBalance();
const akunPremium = new PremiumAccount();
akunPremium.showBalance();
