// Definition of Singleton pattern
// The Singleton pattern ensures that a class has only one instance and provides a global point of access to it.

// class Singleton {
//     private static instance: PrismaClient 

//     private constructor() {}

//     static getInstance () : PrismaClient {
//         if(!Singleton.instance) {
//             Singleton.instance = new PrismaClient()
//         }

//         return Singleton.instance
//     }
// }


class Database {
    static instance: any;

    constructor() {
        if(Database.instance) {
            return Database.instance
        }

        Database.instance = this
    }
}

const db1 = new Database()
const db2 = new Database()

console.log(db1 === db2) //true