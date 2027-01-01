package routes

import (
	"net/http"

	"api.com/models"
	"github.com/gin-gonic/gin"
)

func updateProgress(context *gin.Context) {
	type ProgressUpdate struct {
		Module   string  `binding:"required"`
		Progress float64 `binding:"required"`
	}

	var progressUpdate *ProgressUpdate
	err := context.ShouldBindJSON(&progressUpdate)
	if err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"message": "Invalid progress data"})
		return
	}

	userId := context.GetInt64("userId")
	err = models.UpdateModuleProgress(userId, progressUpdate.Module, progressUpdate.Progress)
	if err != nil && err.Error() == "Invalid module name" {
		context.JSON(http.StatusBadRequest, gin.H{"message": "Invalid module name"})
		return
	}
	if err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"message": "Could not update progress data"})
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Updated progress data"})
}

func getProgress(context *gin.Context) {
	userId := context.GetInt64("userId")
	type Module struct {
		Module string `binding:"required"`
	}
	var module *Module
	err := context.ShouldBindJSON(&module)
	if err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"message": "Invalid module data"})
		return
	}

	progress, err := models.GetModuleProgress(userId, module.Module)
	if err != nil && err.Error() == "Invalid module name" {
		context.JSON(http.StatusBadRequest, gin.H{"message": "Invalid module name"})
		return
	}
	if err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"message": "Could not get progress data"})
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Fetching progress data successful", "progress": progress})
}
