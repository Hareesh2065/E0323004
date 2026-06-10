import express from "express";
import dotenv from "dotenv";
import { getDepots, getVehicles } from "./fetchData.js";
import { selectTasks } from "./scheduler.js";

dotenv.config();

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Vehicle Maintenance Scheduler API Running...");
});

app.get("/schedule", async (req, res) => {
  try {
    const depots = await getDepots();
    const vehicles = await getVehicles();

    const results = depots.map((depot) => {
      const schedule = selectTasks(
        vehicles,
        depot.MechanicHours
      );

      return {
        depotId: depot.ID,
        mechanicHours: depot.MechanicHours,
        totalImpact: schedule.totalImpact,
        totalTasks: schedule.selectedTasks.length,
        selectedTasks: schedule.selectedTasks.map(
          task => task.TaskID
        )
      };
    });

    res.status(200).json({
      success: true,
      schedules: results
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(
    `Server running at http://localhost:${PORT}`
  );
});