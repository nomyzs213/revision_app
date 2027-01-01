package main

import (
	"fmt"
	"os"

	"api.com/db"
	"api.com/routes"
	"api.com/utils"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	godotenv.Load("../../.env")

	db.InitDB()
	defer db.DB.Close()

	utils.StartMailGarbageCollector()
	utils.StartUnverifiedUsersGarbagerCollector()
	utils.StartSessionsGarbageCollector()

	create_admin()

	server := gin.Default()

	server.SetTrustedProxies(nil)

	routes.ChechForRoutes(server)
	err := server.Run(os.Getenv("GO_PORT"))
	if err != nil {
		panic(fmt.Sprintf("Server couldn't start: %v", err))
	}

}
