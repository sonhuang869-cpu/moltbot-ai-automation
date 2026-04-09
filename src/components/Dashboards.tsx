"use client";

import { useState } from "react";

const mockDashboardData = {
  daily: {
    title: "Daily Snapshot",
    metrics: [
      { label: "Shift Production", value: "2,450 tons", change: "+5.2%" },
      { label: "Equipment Uptime", value: "94.5%", change: "+1.8%" },
      { label: "Fuel Consumption", value: "12,340 L", change: "-3.2%" },
      { label: "Safety Incidents", value: "0", change: "0%" },
    ],
    alerts: [
      { type: "warning", message: "Haul Truck #7 - Scheduled maintenance in 2 hours" },
      { type: "info", message: "Shift B started at 06:00 - 45 workers on site" },
    ],
  },
  weekly: {
    title: "Weekly Summary",
    metrics: [
      { label: "Total Production", value: "17,150 tons", change: "+8.4%" },
      { label: "Avg. Equipment Uptime", value: "92.3%", change: "+2.1%" },
      { label: "Cost per Ton", value: "$12.45", change: "-4.5%" },
      { label: "Maintenance Events", value: "12", change: "-2" },
    ],
    alerts: [
      { type: "success", message: "Weekly production target exceeded by 8%" },
      { type: "info", message: "3 equipment units completed preventive maintenance" },
    ],
  },
  monthly: {
    title: "Monthly Report",
    metrics: [
      { label: "Monthly Output", value: "68,200 tons", change: "+12.1%" },
      { label: "Fleet Efficiency", value: "89.7%", change: "+5.3%" },
      { label: "Operational Costs", value: "$850K", change: "-7.8%" },
      { label: "Zero Incident Days", value: "28", change: "+3" },
    ],
    alerts: [
      { type: "success", message: "Best monthly performance in Q1 2026" },
      { type: "warning", message: "Budget review meeting scheduled for next week" },
    ],
  },
};

const AlertIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const TrendUpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const TrendDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
    <polyline points="17 18 23 18 23 12" />
  </svg>
);

export default function Dashboards() {
  const [activeTab, setActiveTab] = useState<"daily" | "weekly" | "monthly">("daily");
  const data = mockDashboardData[activeTab];

  return (
    <section id="dashboards" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-900 mb-4">
            Intelligent{" "}
            <span className="bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
              Dashboards
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real-time insights with automated daily, weekly, and monthly reports
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white rounded-lg p-1 shadow-md">
            {(["daily", "weekly", "monthly"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-md font-medium transition-all ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-sm"
                    : "text-gray-600 hover:text-primary-600"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {/* Dashboard Header */}
          <div className="bg-gradient-to-r from-primary-700 to-primary-600 px-6 py-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">{data.title}</h3>
              <span className="text-primary-200 text-sm">
                Last updated: {new Date().toLocaleString()}
              </span>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="p-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {data.metrics.map((metric, index) => {
                const isPositive = metric.change.startsWith("+") || metric.change === "0%";
                const isNeutral = metric.change === "0%" || metric.change === "0";
                return (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-xl p-4 border border-gray-100"
                  >
                    <p className="text-sm text-gray-500 mb-1">{metric.label}</p>
                    <p className="text-2xl font-bold text-dark-900 mb-2">
                      {metric.value}
                    </p>
                    <div
                      className={`flex items-center gap-1 text-sm ${
                        isNeutral
                          ? "text-gray-500"
                          : isPositive
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {!isNeutral && (isPositive ? <TrendUpIcon /> : <TrendDownIcon />)}
                      <span>{metric.change}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Chart Placeholder */}
            <div className="bg-gray-50 rounded-xl p-6 mb-6 border border-gray-100">
              <h4 className="text-lg font-semibold text-dark-900 mb-4">
                Production Trend
              </h4>
              <div className="h-48 flex items-end justify-between gap-2">
                {[65, 78, 82, 70, 88, 95, 85].map((height, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-md transition-all hover:from-secondary-500 hover:to-secondary-400"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-xs text-gray-500">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts */}
            <div>
              <h4 className="text-lg font-semibold text-dark-900 mb-4">
                Active Alerts
              </h4>
              <div className="space-y-3">
                {data.alerts.map((alert, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-3 p-4 rounded-lg ${
                      alert.type === "warning"
                        ? "bg-yellow-50 text-yellow-800"
                        : alert.type === "success"
                        ? "bg-green-50 text-green-800"
                        : "bg-blue-50 text-blue-800"
                    }`}
                  >
                    <span
                      className={
                        alert.type === "warning"
                          ? "text-yellow-600"
                          : alert.type === "success"
                          ? "text-green-600"
                          : "text-blue-600"
                      }
                    >
                      {alert.type === "warning" ? (
                        <AlertIcon />
                      ) : alert.type === "success" ? (
                        <CheckCircleIcon />
                      ) : (
                        <InfoIcon />
                      )}
                    </span>
                    <span className="text-sm">{alert.message}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Use Cases */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Shift Reports",
              description: "Automated shift handover reports with key metrics and incidents",
            },
            {
              title: "Downtime Alerts",
              description: "Real-time notifications for equipment downtime and maintenance needs",
            },
            {
              title: "Cost Analytics",
              description: "Track cost per ton, fuel efficiency, and operational expenses",
            },
          ].map((useCase, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
            >
              <h4 className="text-lg font-semibold text-dark-900 mb-2">
                {useCase.title}
              </h4>
              <p className="text-gray-600">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
