"use client";

import { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { HiOutlineSparkles, HiOutlineGlobe, HiOutlineLightningBolt } from "react-icons/hi";
import type { DonkiSummary } from "@/types/nasa";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend, Filler);

interface DashboardSectionProps {
  summary: DonkiSummary | null;
}

const KPI_ITEMS = [
  {
    id: "total",
    label: "Total Events",
    icon: <HiOutlineSparkles size={22} />,
    getValue: (summary: DonkiSummary | null) => summary?.totalEvents ?? "—",
    accent: "text-accent-electric"
  },
  {
    id: "storms",
    label: "Geomagnetic Storms",
    icon: <HiOutlineGlobe size={22} />,
    getValue: (summary: DonkiSummary | null) => summary?.geomagneticStormCount ?? "—",
    accent: "text-highlight-star"
  },
  {
    id: "flares",
    label: "Solar Flares",
    icon: <HiOutlineLightningBolt size={22} />,
    getValue: (summary: DonkiSummary | null) => summary?.flareCount ?? "—",
    accent: "text-accent-nebula"
  }
];

export function DashboardSection({ summary }: DashboardSectionProps) {
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  const recentAlerts = useMemo(
    () => summary?.timeline?.slice(0, 4) ?? [],
    [summary]
  );

  const timelineData = useMemo(() => {
    if (!summary?.timeline?.length) {
      return {
        labels: ["Awaiting", "NASA", "Telemetry"],
        datasets: [
          {
            label: "Event Intensity",
            data: [0, 0.3, 0],
            fill: true,
            borderColor: "rgba(0, 212, 255, 0.8)",
            backgroundColor: "rgba(0, 212, 255, 0.25)",
            tension: 0.35,
            pointRadius: 0
          }
        ]
      };
    }

  const labels = summary.timeline.map((item: DonkiSummary["timeline"][number]) => 
    isClient ? new Date(item.time).toLocaleString() : item.time.split('T')[0]
  );
  const data = summary.timeline.map((item: DonkiSummary["timeline"][number]) => item.intensity);

    return {
      labels,
      datasets: [
        {
          label: "Event Intensity",
          data,
          fill: true,
          borderColor: "rgba(0, 212, 255, 0.9)",
          backgroundColor: "rgba(0, 212, 255, 0.25)",
          tension: 0.35,
          pointRadius: 3,
          pointBackgroundColor: "rgba(0, 212, 255, 0.9)",
          borderWidth: 2
        }
      ]
    };
  }, [summary]);

  const stackedData = useMemo(() => {
    if (!summary) {
      return {
        labels: ["CME", "GST", "FLR", "SEP"],
        datasets: [
          {
            label: "Events",
            data: [0, 0, 0, 0],
            backgroundColor: [
              "rgba(0, 212, 255, 0.5)",
              "rgba(181, 55, 242, 0.5)",
              "rgba(255, 0, 110, 0.5)",
              "rgba(255, 215, 0, 0.5)"
            ],
            borderRadius: 12
          }
        ]
      };
    }

    return {
      labels: ["CME", "GST", "FLR", "SEP"],
      datasets: [
        {
          label: "Events",
          data: [
            summary.timeline.filter((item: DonkiSummary["timeline"][number]) => item.label === "CME").length,
            summary.timeline.filter((item: DonkiSummary["timeline"][number]) => item.label === "GST").length,
            summary.timeline.filter((item: DonkiSummary["timeline"][number]) => item.label === "FLR").length,
            summary.timeline.filter((item: DonkiSummary["timeline"][number]) => item.label === "SEP").length
          ],
          backgroundColor: [
            "rgba(0, 212, 255, 0.5)",
            "rgba(181, 55, 242, 0.5)",
            "rgba(255, 0, 110, 0.5)",
            "rgba(255, 215, 0, 0.5)"
          ],
          borderRadius: 12
        }
      ]
    };
  }, [summary]);

  return (
    <section id="dashboard" className="relative px-6 sm:px-10 lg:px-20">
      <div className="aurora-border overflow-hidden rounded-[36px] px-8 py-16 sm:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-spaceGrotesk text-xs uppercase tracking-[0.35em] text-accent-electric/75">Operational Dashboard</p>
            <h2 className="font-orbitron text-3xl uppercase tracking-[0.3em] text-highlight-star">Space Weather Command</h2>
          </div>
          <p className="max-w-xl font-spaceGrotesk text-sm leading-relaxed text-text-soft/75">
            Live NASA DONKI feeds synthesize into mission-critical metrics. Stellar Navigator highlights event severity, cadence, and cross-system alerts for rapid response teams.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-6">
            <motion.div
              className="grid gap-6 sm:grid-cols-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
            >
              {KPI_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="relative overflow-hidden rounded-3xl border border-accent-electric/20 bg-space-navy/65 p-5 shadow-neon"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-electric/10 via-transparent to-accent-purple/10" />
                  <div className="relative flex items-center gap-3 text-sm font-spaceGrotesk uppercase tracking-[0.3em] text-accent-electric/80">
                    <span className={`grid h-10 w-10 place-items-center rounded-full border border-accent-electric/40 bg-space-navy/70 ${item.accent}`}>
                      {item.icon}
                    </span>
                    {item.label}
                  </div>
                  <p className="relative mt-4 font-orbitron text-3xl text-highlight-star">{item.getValue(summary)}</p>
                </div>
              ))}
            </motion.div>
            <motion.div
              className="relative rounded-3xl border border-accent-electric/20 bg-space-navy/65 p-6"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7 }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-accent-electric/10 via-transparent to-accent-purple/10" />
              <div className="relative flex items-center justify-between">
                <h3 className="font-orbitron text-sm uppercase tracking-[0.3em] text-accent-electric">Event Intensity Timeline</h3>
                <span className="font-spaceGrotesk text-[11px] uppercase tracking-[0.35em] text-text-soft/60">
                  Last 7 Days
                </span>
              </div>
              <div className="relative mt-8 h-[240px]">
                <Line
                  data={timelineData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        display: false
                      },
                      tooltip: {
                        backgroundColor: "rgba(10, 14, 39, 0.9)",
                        borderColor: "rgba(0, 212, 255, 0.6)",
                        borderWidth: 1,
                        titleColor: "#f0f4f8",
                        bodyColor: "#f0f4f8"
                      }
                    },
                    scales: {
                      x: {
                        ticks: {
                          color: "rgba(240,244,248,0.65)",
                          maxRotation: 45,
                          minRotation: 45
                        },
                        grid: {
                          color: "rgba(0, 212, 255, 0.08)"
                        }
                      },
                      y: {
                        ticks: {
                          color: "rgba(240,244,248,0.65)"
                        },
                        grid: {
                          color: "rgba(0, 212, 255, 0.05)"
                        }
                      }
                    }
                  }}
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            className="relative flex h-full flex-col gap-6 rounded-3xl border border-accent-electric/20 bg-space-navy/65 p-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
          >
            <div className="absolute inset-0 bg-gradient-to-tl from-accent-purple/10 via-transparent to-accent-electric/10" />
            <div className="relative flex items-center justify-between">
              <h3 className="font-orbitron text-sm uppercase tracking-[0.3em] text-accent-electric">Classification Spread</h3>
              <span className="font-spaceGrotesk text-[11px] uppercase tracking-[0.35em] text-text-soft/60">Mission Scope</span>
            </div>
            <div className="relative h-[220px]">
              <Bar
                data={stackedData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false
                    },
                    tooltip: {
                      backgroundColor: "rgba(10, 14, 39, 0.9)",
                      borderColor: "rgba(181, 55, 242, 0.6)",
                      borderWidth: 1,
                      titleColor: "#f0f4f8",
                      bodyColor: "#f0f4f8"
                    }
                  },
                  scales: {
                    x: {
                      ticks: { color: "rgba(240,244,248,0.65)" },
                      grid: { display: false }
                    },
                    y: {
                      ticks: { color: "rgba(240,244,248,0.65)" },
                      grid: { color: "rgba(181, 55, 242, 0.09)" },
                      suggestedMax: 6,
                      beginAtZero: true
                    }
                  }
                }}
              />
            </div>
            <div className="relative space-y-3 rounded-2xl border border-accent-electric/20 bg-space-navy/60 p-4">
              <p className="font-spaceGrotesk text-xs uppercase tracking-[0.35em] text-accent-electric/80">Alert Log</p>
              <ul className="space-y-2 text-sm text-text-soft/70">
                {recentAlerts.length > 0 ? (
                  recentAlerts.map((item: DonkiSummary["timeline"][number], index: number) => (
                    <li key={`${item.label}-${index}`} className="flex items-center justify-between">
                      <span className="font-spaceGrotesk uppercase tracking-[0.25em] text-accent-electric/80">{item.label}</span>
                      <span>{isClient ? new Date(item.time).toLocaleString() : item.time.split('T')[0]}</span>
                    </li>
                  ))
                ) : (
                  <li className="text-text-soft/60">No recent alerts. Connect NASA API key to activate mission data.</li>
                )}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
