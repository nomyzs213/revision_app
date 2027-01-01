package models

import (
	"errors"

	"api.com/db"
)

func UpdateModuleProgress(userId int64, module string, progress float64) error {
	accepted := map[string]bool{
		"javascript": true,
		"html":       true,
		"css":        true,
	}
	if accepted[module] == false {
		return errors.New("Invalid module name")
	}

	query := "UPDATE module_progress SET progress = ? WHERE user_id = ? AND module_name = ?"
	_, err := db.DB.Exec(query, progress, userId, module)
	if err != nil {
		return err
	}
	return nil

}
func GetModuleProgress(userId int64, module string) (float64, error) {
	accepted := map[string]bool{
		"javascript": true,
		"html":       true,
		"css":        true,
	}
	if accepted[module] == false {
		return 0, errors.New("Invalid module name")
	}

	var progress float64

	query := "SELECT progress FROM module_progress WHERE user_id = ? AND module_name = ?"
	err := db.DB.QueryRow(query, userId, module).Scan(&progress)
	if err != nil {
		return 0, err
	}
	return progress, nil

}
