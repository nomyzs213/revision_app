import {Sequelize} from "sequelize";

const startDb = async () => {
    const sequelize = new Sequelize({
        dialect: "sqlite",
        storage: "./database.sqlite"
    })

    try{
        await sequelize.authenticate()
        await sequelize.sync()
    }
    catch (err){
        console.log(err.message);
    }
}

export default startDb


