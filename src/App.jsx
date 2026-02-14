/** @format */

import { useEffect, useRef, useState } from 'react';
import { Canvas, loadSVGFromString, util } from 'fabric';
import mockdoc from './mockdoc.json';
import seatSvgString from './seat.svg?raw';
import './app.css';
// Adding events to the html tags.
function App() {
  const [canvas, setCanvas] = useState(null);
  const canvasRef = useRef(null);
  const containerRef = useRef();

  // mock that the icon is being fetched from Database with dimensions when page refreshed.
  // use mockdoc fields dimensions and position to render icon
  function renderIcon(doc) {
    if (!canvas) {
      console.error('Canvas not initialized');
      return;
    }

    try {
      // Simulate database fetch - using mockdoc data
      const seatData = doc;

      // Get canvas dimensions
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      // Convert relative coordinates to absolute pixels
      const absoluteX = seatData.position.x * canvasWidth;
      const absoluteY = seatData.position.y * canvasHeight;
      const absoluteWidth = seatData.dimensions.width * canvasWidth;
      const absoluteHeight = seatData.dimensions.height * canvasHeight;

      // Use the imported SVG string
      const svgString = seatSvgString;

      console.log('Rendering seat from database data:', seatData);
      console.log('Canvas dimensions:', {
        width: canvasWidth,
        height: canvasHeight,
      });
      console.log('Calculated absolute position:', {
        x: absoluteX,
        y: absoluteY,
        width: absoluteWidth,
        height: absoluteHeight,
      });

      // Load SVG and position it according to database data
      loadSVGFromString(svgString)
        .then(({ objects, options }) => {
          if (!objects || objects.length === 0) {
            console.error('No objects loaded from SVG');
            return;
          }

          const obj = util.groupSVGElements(objects, options);

          // Set position and dimensions based on database data
          obj.set({
            left: absoluteX,
            top: absoluteY,
            angle: seatData.position.rotation,
            scaleX: absoluteWidth / obj.width,
            scaleY: absoluteHeight / obj.height,
            selectable: true,
          });

          canvas.add(obj);
          canvas.renderAll();
          console.log('Seat rendered successfully from database');
        })
        .catch((error) => {
          console.error('Error loading SVG for database seat:', error);
        });
    } catch (error) {
      console.error('Error in renderIcon:', error);
    }
  }

  // Add icon to canvas
  async function addIcon() {
    if (!canvas) {
      console.error('Canvas not initialized');
      return;
    }

    try {
      // Fabric.js v7 uses Promise-based API
      loadSVGFromString(seatSvgString)
        .then(({ objects, options }) => {
          if (!objects || objects.length === 0) {
            console.error('No objects loaded from SVG');
            return;
          }

          const obj = util.groupSVGElements(objects, options);

          // target size
          const TARGET_SIZE = 24;

          // scale proportionally
          const scale = TARGET_SIZE / obj.width;

          obj.scale(scale);

          // optional: set position
          obj.set({
            left: 100,
            top: 100,
            selectable: true,
          });

          canvas.add(obj);
          canvas.renderAll();
        })
        .catch((error) => {
          console.error('Error loading SVG:', error);
        });
    } catch (error) {
      console.error('Error in addIcon:', error);
    }
  }

  // Initialize canvas
  useEffect(() => {
    if (!canvasRef.current) return;

    const container = containerRef.current;
    const containerStyle = window.getComputedStyle(container);

    // Get actual available space excluding padding
    const paddingX =
      parseFloat(containerStyle.paddingLeft) +
      parseFloat(containerStyle.paddingRight);
    const paddingY =
      parseFloat(containerStyle.paddingTop) +
      parseFloat(containerStyle.paddingBottom);

    const availableWidth = container.offsetWidth - paddingX;
    const availableHeight = container.offsetHeight - paddingY;

    console.log('Container dimensions:', {
      offsetWidth: container.offsetWidth,
      offsetHeight: container.offsetHeight,
      paddingX,
      paddingY,
      availableWidth,
      availableHeight,
    });

    const instance = new Canvas(canvasRef.current, {
      width: availableWidth,
      height: availableHeight,
    });
    instance.backgroundColor = '#e5e5ddff';
    instance.renderAll();
    setCanvas(instance);

    return () => {
      instance.dispose();
    };
  }, []);

  return (
    <>
      <div className="button-container">
        {/* Add button */}
        <button onClick={addIcon}>Add</button>
        {/* Render from database button */}
        <button
          onClick={() => {
            mockdoc.forEach((doc) => {
              renderIcon(doc);
            });
          }}
        >
          Render from DB
        </button>
      </div>
      <div className="container" ref={containerRef}>
        <div className="canvas-container">
          <canvas id="canvas" ref={canvasRef}></canvas>
        </div>
      </div>
    </>
  );
}

export default App;
