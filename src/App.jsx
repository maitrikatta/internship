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

  // Update seat position in database (mock function)
  function updateSeatPosition(seatData, fabricObject) {
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    // Convert absolute position back to relative coordinates
    const newPosition = {
      x: fabricObject.left / canvasWidth,
      y: fabricObject.top / canvasHeight,
      rotation: fabricObject.angle,
      dimensions: {
        width: (fabricObject.width * fabricObject.scaleX) / canvasWidth,
        height: (fabricObject.height * fabricObject.scaleY) / canvasHeight,
      },
    };

    console.log('Updating seat position in database:', {
      seatData,
      newPosition,
    });

    // In real app, this would be an API call:
    // await api.updateSeat(seatData.id, newPosition);
  }

  // Align selected seats in a grid within their selection bounds
  function alignSelectedSeats() {
    if (!canvas) return;

    const selectedObjects = canvas.getActiveObjects();
    if (selectedObjects.length === 0) {
      console.log('No objects selected for alignment');
      return;
    }

    console.log(
      'Aligning selected seats within selection bounds:',
      selectedObjects.length
    );

    // Calculate selection bounds
    const active = canvas.getActiveObject();
    console.log(active.type);
    const selectionBounds = active.getBoundingRect(true);
    const boundsWidth = selectionBounds.width;
    const boundsHeight = selectionBounds.height;
    const boundsLeft = selectionBounds.left;
    const boundsTop = selectionBounds.top;

    // Calculate grid layout within bounds
    const objectCount = selectedObjects.length;
    const padding = 10; // 10px padding between objects
    const totalObjectWidth = boundsWidth - padding * (objectCount - 1);
    const objectWidth = Math.min(
      totalObjectWidth / objectCount,
      boundsHeight * 0.8
    ); // Don't exceed 80% of bounds height

    // Calculate starting position to center within bounds
    const totalWidth = objectWidth * objectCount + padding * (objectCount - 1);
    const startX = boundsLeft + (boundsWidth - totalWidth) / 2;
    const startY = boundsTop + (boundsHeight - objectWidth) / 2;

    // Align objects in a row within selection bounds
    selectedObjects.forEach((obj, index) => {
      const newX = startX + index * (objectWidth + padding);
      const newY = startY;

      console.log(`Aligning object ${index + 1} to:`, { x: newX, y: newY });

      // Animate to new position
      obj.animate(
        {
          left: newX,
          top: newY,
          scaleX: objectWidth / obj.width,
          scaleY: objectWidth / obj.height,
        },
        {
          duration: 300,
          onChange: canvas.renderAll.bind(canvas),
          onComplete: () => {
            console.log(`Object ${index + 1} aligned successfully`);
          },
        }
      );
    });

    // Clear selection after alignment
    canvas.discardActiveObject();
    canvas.renderAll();
  }

  // mock that the icon is being fetched from Database with dimensions when page refreshed.
  // use mockdoc fields dimensions and position to render icon
  async function renderIcon(doc) {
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

      // Load SVG and position it according to database data
      const { objects, options } = await loadSVGFromString(svgString);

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
        hasControls: true,
        hasBorders: true,
      });

      // Add event listeners
      obj.on('selected', () => {
        console.log('Seat selected:', seatData);
        obj.set('stroke', '#ff0000');
        obj.set('strokeWidth', 2);
        canvas.renderAll();
      });

      obj.on('deselected', () => {
        console.log('Seat deselected:', seatData);
        obj.set('stroke', 'transparent');
        obj.set('strokeWidth', 0);
        canvas.renderAll();
      });

      obj.on('moving', () => {
        console.log('Seat moving:', {
          left: obj.left,
          top: obj.top,
        });
      });

      obj.on('modified', () => {
        console.log('Seat modified:', {
          left: obj.left,
          top: obj.top,
          scaleX: obj.scaleX,
          scaleY: obj.scaleY,
          angle: obj.angle,
        });

        // Update database with new position
        updateSeatPosition(seatData, obj);
      });

      obj.on('mousedown', (e) => {
        console.log('Seat clicked:', seatData);
        // Show seat details or context menu
      });

      canvas.add(obj);
      canvas.renderAll();
      console.log('Seat rendered successfully from database');
    } catch (error) {
      console.error('Error in renderIcon:', error);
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

    const instance = new Canvas(canvasRef.current, {
      width: availableWidth,
      height: availableHeight,
    });
    instance.backgroundColor = '#e5e5ddff';
    instance.renderAll();
    setCanvas(instance);

    // Add canvas-level events
    instance.on('object:added', (e) => {
      console.log('Object added to canvas:', e.target);
    });

    instance.on('object:removed', (e) => {
      console.log('Object removed from canvas:', e.target);
    });

    instance.on('selection:created', (e) => {
      console.log('Selection created:', e.selected);
    });

    instance.on('selection:cleared', () => {
      console.log('Selection cleared');
    });

    instance.on('mouse:down', (e) => {
      if (!e.target) {
        console.log('Canvas clicked (empty space)');
      }
    });

    return () => {
      instance.dispose();
    };
  }, []);

  return (
    <>
      <div className="button-container">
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
        {/* Align selected seats button */}
        <button onClick={alignSelectedSeats}>Align Selected</button>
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
