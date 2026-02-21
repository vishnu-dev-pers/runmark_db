// import { useEffect, useRef } from "react";
// import maplibregl from "maplibre-gl";
// import { motion } from "framer-motion";

// const ProductPreview = () => {
//   const mapContainer = useRef<HTMLDivElement | null>(null);
//   const mapRef = useRef<maplibregl.Map | null>(null);

//   useEffect(() => {
//     if (!mapContainer.current || mapRef.current) return;

//     const center: [number, number] = [77.5857, 12.9063]; // JP Nagar

//     const map = new maplibregl.Map({
//       container: mapContainer.current,
//       style: {
//         version: 8,
//         sources: {
//           carto: {
//             type: "raster",
//             tiles: [
//               "https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
//               "https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
//               "https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
//             ],
//             tileSize: 256,
//           },
//         },
//         layers: [
//           {
//             id: "carto-layer",
//             type: "raster",
//             source: "carto",
//           },
//         ],
//       },
//       center,
//       zoom: 15,
//     });

//     map.on("load", () => {
//       // --------- CIRCLE WALK ---------
//       const circleCoords: number[][] = [];
//       const radius = 0.005;
//       for (let i = 0; i <= 360; i += 10) {
//         const angle = (i * Math.PI) / 180;
//         circleCoords.push([
//           center[0] + radius * Math.cos(angle),
//           center[1] + radius * Math.sin(angle),
//         ]);
//       }

//       // --------- RECTANGLE WALK ---------
//       const rectangleCoords = [
//         [77.5807, 12.9023],
//         [77.5907, 12.9023],
//         [77.5907, 12.9103],
//         [77.5807, 12.9103],
//         [77.5807, 12.9023],
//       ];

//       // --------- STAR EXPLORE ---------
//       const starCoords = [
//         center,
//         [77.5887, 12.9123],
//         [77.5827, 12.9083],
//         [77.5897, 12.9043],
//         [77.5837, 12.9123],
//         center,
//       ];

//       const combinedRoute = {
//         type: "Feature",
//         geometry: {
//           type: "LineString",
//           coordinates: [
//             ...circleCoords,
//             ...rectangleCoords,
//             ...starCoords,
//           ],
//         },
//       };

//       map.addSource("route", {
//         type: "geojson",
//         data: combinedRoute,
//       });

//       map.addLayer({
//         id: "route-line",
//         type: "line",
//         source: "route",
//         paint: {
//           "line-color": "#00FF88",
//           "line-width": 4,
//         },
//       });

//       // --------- TERRITORY FILL ---------
//       const territory = {
//         type: "Feature",
//         geometry: {
//           type: "Polygon",
//           coordinates: [[
//             [77.578, 12.900],
//             [77.595, 12.900],
//             [77.595, 12.915],
//             [77.578, 12.915],
//             [77.578, 12.900],
//           ]],
//         },
//       };

//       map.addSource("territory", {
//         type: "geojson",
//         data: territory,
//       });

//       map.addLayer({
//         id: "territory-fill",
//         type: "fill",
//         source: "territory",
//         paint: {
//           "fill-color": "#00FF88",
//           "fill-opacity": 0.12,
//         },
//       });

//       // --------- USER PULSE MARKER ---------
//       const marker = new maplibregl.Marker({
//         color: "#00FF88",
//       })
//         .setLngLat(center)
//         .addTo(map);
//     });

//     mapRef.current = map;
//   }, []);

//   return (
//     <section>
//       <div className="container" style={{ textAlign: "center" }}>
//         <motion.h2
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           inside runmark.
//         </motion.h2>

//         <motion.p
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 0.6 }}
//           transition={{ delay: 0.3 }}
//           style={{ marginBottom: "4rem" }}
//         >
//           your walks, runs, and explorations shape your territory.
//         </motion.p>

//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1 }}
//           style={{
//             margin: "0 auto",
//             width: "340px",
//             height: "680px",
//             borderRadius: "36px",
//             padding: "16px",
//             background: "#0F141B",
//             border: "1px solid rgba(255,255,255,0.08)",
//             boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
//           }}
//         >
//           <div
//             style={{
//               width: "100%",
//               height: "100%",
//               borderRadius: "28px",
//               overflow: "hidden",
//               display: "flex",
//               flexDirection: "column",
//             }}
//           >
//             <div style={{ padding: "16px" }}>
//               <h3>Mio</h3>
//               <p style={{ fontSize: "0.8rem", opacity: 0.6 }}>
//                 JP Nagar Territory
//               </p>
//             </div>

//             <div ref={mapContainer} style={{ flex: 1 }} />

//             <div
//               style={{
//                 padding: "16px",
//                 borderTop: "1px solid rgba(255,255,255,0.06)",
//                 fontSize: "0.9rem",
//               }}
//             >
//               territory expanded across JP Nagar.
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default ProductPreview;


import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import { motion } from "framer-motion";

const JP_CENTER: [number, number] = [77.5857, 12.9063];

const ProductPreview = () => {
  const [page, setPage] = useState(0);
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  /* ---------------- MAP INIT ---------------- */

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          carto: {
            type: "raster",
            tiles: [
              "https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
              "https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
              "https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
            ],
            tileSize: 256,
          },
        },
        layers: [
          {
            id: "carto-layer",
            type: "raster",
            source: "carto",
          },
        ],
      },
      center: JP_CENTER,
      zoom: 15,
    });

    map.on("load", () => {
      // Calm circular route
      const circle: number[][] = [];
      const r = 0.004;

      for (let i = 0; i <= 360; i += 12) {
        const a = (i * Math.PI) / 180;
        circle.push([
          JP_CENTER[0] + r * Math.cos(a),
          JP_CENTER[1] + r * Math.sin(a),
        ]);
      }

      map.addSource("route", {
        type: "geojson",
        data: {
          type: "Feature",
          geometry: {
            type: "LineString",
            coordinates: circle,
          },
        },
      });

      map.addLayer({
        id: "route-line",
        type: "line",
        source: "route",
        paint: {
          "line-color": "#00FF88",
          "line-width": 3,
        },
      });

      map.addLayer({
        id: "territory-fill",
        type: "fill",
        source: "route",
        paint: {
          "fill-color": "#00FF88",
          "fill-opacity": 0.08,
        },
      });
    });

    mapRef.current = map;
  }, []);

  /* ---------------- MAP ZOOM ON SCREEN CHANGE ---------------- */

  useEffect(() => {
    if (page === 1 && mapRef.current) {
      mapRef.current.easeTo({
        zoom: 16,
        duration: 1200,
      });
    }
  }, [page]);

  /* ---------------- SLIDER LOGIC ---------------- */

  const handleDragEnd = (
    _: any,
    info: { offset: { x: number } }
  ) => {
    if (info.offset.x < -50 && page < 2) {
      setPage(page + 1);
    } else if (info.offset.x > 50 && page > 0) {
      setPage(page - 1);
    }
  };

  return (
    <section>
      <div className="container" style={{ textAlign: "center" }}>
        <h2>inside runmark.</h2>
        <p style={{ marginBottom: "3rem" }}>
          calm presence. meaningful growth.
        </p>

        <div
          style={{
            margin: "0 auto",
            width: "360px",
            height: "720px",
            borderRadius: "40px",
            padding: "16px",
            background: "#0F141B",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            animate={{
              x: -page * 360,
              scale: 1 - page * 0.01,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            style={{
              display: "flex",
              width: "1080px",
              height: "100%",
            }}
          >
            {/* SCREEN 1 — CHAT */}
            <div
              style={{
                width: "360px",
                padding: "24px",
                background: "#070B10",
                position: "relative",
              }}
            >
              <h3>Mio</h3>
              <p style={{ opacity: 0.6, marginBottom: "24px" }}>
                JP Nagar, Bangalore
              </p>

              <div
                style={{
                  background: "rgba(255,255,255,0.05)",
                  padding: "14px",
                  borderRadius: "16px",
                  marginBottom: "16px",
                }}
              >
                i noticed your evening walk.
              </div>

              <div
                style={{
                  background: "rgba(0,255,136,0.08)",
                  padding: "14px",
                  borderRadius: "16px",
                  textAlign: "right",
                }}
              >
                felt calm today.
              </div>

              <p
                style={{
                  position: "absolute",
                  bottom: "60px",
                  width: "100%",
                  textAlign: "center",
                  fontSize: "0.8rem",
                  opacity: 0.4,
                }}
              >
                swipe to explore →
              </p>
            </div>

            {/* SCREEN 2 — MAP */}
            <div
              style={{
                width: "360px",
                background: "#070B10",
              }}
            >
              <div
                ref={mapContainer}
                style={{ width: "100%", height: "100%" }}
              />
            </div>

            {/* SCREEN 3 — GROWTH */}
            <div
              style={{
                width: "360px",
                background: "#070B10",
                padding: "40px",
                textAlign: "center",
              }}
            >
              <h2 style={{ marginBottom: "10px" }}>72%</h2>
              <p style={{ opacity: 0.6, marginBottom: "20px" }}>
                JP Nagar Covered
              </p>

              <div
                style={{
                  height: "10px",
                  borderRadius: "6px",
                  background: "rgba(255,255,255,0.08)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "72%",
                    height: "100%",
                    background: "#00FF88",
                  }}
                />
              </div>

              <p style={{ marginTop: "20px", opacity: 0.6 }}>
                6 day streak
              </p>
            </div>
          </motion.div>

          {/* PAGINATION DOTS */}
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "8px",
            }}
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: page === i ? "18px" : "8px",
                  height: "8px",
                  borderRadius: "20px",
                  background:
                    page === i
                      ? "#00FF88"
                      : "rgba(255,255,255,0.2)",
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductPreview;
