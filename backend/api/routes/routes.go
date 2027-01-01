package routes

import (
	"api.com/middlewares"
	"github.com/gin-gonic/gin"
)

func ChechForRoutes(server *gin.Engine) {

	server.POST("api.com/register", createUser)
	server.POST("api.com/register/verify", verifyUser)
	server.POST("api.com/login", loginUser)
	server.PUT("api.com/update", updateUser)
	server.GET("api.com/passwordReset", sendPasswordResetEmail)
	server.POST("api.com/register/verify/resend", resendVerificationCode)
	authenticated := server.Group("/")
	authenticated.Use(middlewares.Authenticate)

	authenticated.DELETE("api.com/delete", deleteAccount)
	authenticated.DELETE("api.com/logout", logout)
	authenticated.PUT("api.com/updateModuleProgress", updateProgress)
	authenticated.GET("api.com/getModuleProgress", getProgress)

	authenticatedAdmin := server.Group("/")
	authenticatedAdmin.Use(middlewares.AuthenticateAdmin)

	authenticatedAdmin.GET("api.com/searchUser", getUserData)
	authenticatedAdmin.GET("api.com/searchUsers", getUsersData)
	authenticatedAdmin.PUT("api.com/ban/:id", banUser)
	authenticatedAdmin.DELETE("api.com/deleteuser/:id", adminDeleteUser)
	authenticatedAdmin.PUT("api.com/updateadmin/:id", adminUpdateUserData)
	authenticatedAdmin.PUT("api.com/permban/:id", permBanUser)
	authenticatedAdmin.GET("api.com/getPermbanned", getPermBannedIPs)
	authenticatedAdmin.PUT("api.com/revokeban/:id", revokeBan)
	authenticatedAdmin.DELETE("api.com/revokePermban", revokePermBan)

}
