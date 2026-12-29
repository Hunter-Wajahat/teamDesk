import nodeCron from "node-cron";
import employee from "../model/employeeSchema.js";

function resetLeaveBalence() { 
    // Runs every January 1st at 00:00:00 Asia/Karachi time
    nodeCron.schedule(
      "0 0 1 1 *",
      async () => {
        try {
          const result = await employee.updateMany(
            {},
            { $set: { leaveBalence: 12 } }
          );
          console.log(`Reset leave balance for ${result.modifiedCount} employees.`);
        } catch (error) {
          console.error("Failed to reset employee leave balances:", error);
        }
      },
      { timezone: "Asia/Karachi" }
    );
}

export default resetLeaveBalence
