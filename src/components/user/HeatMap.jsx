import React, { useState, useEffect } from "react";
import HeatMap from "@uiw/react-heat-map";
import "./heatmap.css";

const generateActivityData = (startDate, endDate) => {
  const data = [];
  let currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    data.push({
      date: currentDate.toISOString().split("T")[0],
      count: Math.floor(Math.random() * 50),
    });

    currentDate.setUTCDate(currentDate.getUTCDate() + 1);
  }

  return data;
};

const HeatMapProfile = () => {
  const [activityData, setActivityData] = useState([]);

  const year = new Date().getFullYear();

  const startDate = new Date(Date.UTC(year, 0, 1));
  const endDate = new Date(Date.UTC(year, 11, 31));

  useEffect(() => {
    const data = generateActivityData(
      new Date(Date.UTC(year, 0, 1)),
      new Date(Date.UTC(year, 11, 31)),
    );

    setActivityData(data);
  }, [year]);

  const totalContributions = activityData.reduce(
    (total, item) => total + item.count,
    0,
  );

  return (
    <div className="heatmap-container">
      <h5 className="mb-3">
        {totalContributions} contributions in {year}
      </h5>

      <div className="heatmap-scroll">
        <HeatMap
          className="contribution-heatmap"
          value={activityData}
          startDate={startDate}
          endDate={endDate}
          width={1050}
          height={200}
          rectSize={15}
          space={4}
          weekLabels={["", "Mon", "", "Wed", "", "Fri", ""]}
          monthLabels={[
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ]}
          rectProps={{
            rx: 2,
          }}
          panelColors={{
            0: "#161b22",
            1: "#0e4429",
            10: "#006d32",
            20: "#26a641",
            30: "#39d353",
          }}
          legendCellSize={0}
        />
      </div>

      <div className="heatmap-legend">
        <span>Less</span>

        <div style={{ backgroundColor: "#161b22" }} />
        <div style={{ backgroundColor: "#0e4429" }} />
        <div style={{ backgroundColor: "#006d32" }} />
        <div style={{ backgroundColor: "#26a641" }} />
        <div style={{ backgroundColor: "#39d353" }} />

        <span>More</span>
      </div>
    </div>
  );
};

export default HeatMapProfile;
