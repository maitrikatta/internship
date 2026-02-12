
import { useEffect, useRef, useState } from 'react';
import { Canvas, loadSVGFromString, util } from 'fabric';
import mockdoc from './mockdoc.json';
import './app.css';

// Adding events to the html tags.
function App() {
  const [canvas, setCanvas] = useState(null);
  const canvasRef = useRef(null);
  
  // mock that the icon is being fetched from Database with dimensions when page refreshed.
  // use mockdoc fields dimensions and position to render icon
  function renderIcon() {
    if (!canvas) {
      console.error('Canvas not initialized');
      return;
    }
    
    try {
      // Simulate database fetch - using mockdoc data
      const seatData = mockdoc;
      
      // Get canvas dimensions
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      
      // Convert relative coordinates to absolute pixels
      const absoluteX = seatData.position.x * canvasWidth;
      const absoluteY = seatData.position.y * canvasHeight;
      const absoluteWidth = seatData.dimensions.width * canvasWidth;
      const absoluteHeight = seatData.dimensions.height * canvasHeight;
      
      // Use the same SVG as addIcon for consistency
      const svgString = `<svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 100 100" width="24" fill="#e3e3e3"><path d="M160-120v-240h640v240h-80v-160H240v160h-80Zm20-280q-25 0-42.5-17.5T120-460q0-25 17.5-42.5T180-520q25 0 42.5 17.5T240-460q0 25-17.5 42.5T180-400Zm100 0v-360q0-33 23.5-56.5T360-840h240q33 0 56.5 23.5T680-760v360H280Zm457.5-17.5Q720-435 720-460t17.5-42.5Q755-520 780-520t42.5 17.5Q840-485 840-460t-17.5 42.5Q805-400 780-400t-42.5-17.5ZM360-480h240v-280H360v280Zm0 0h240-240Z"/></svg>`;
      
      console.log('Rendering seat from database data:', seatData);
      console.log('Canvas dimensions:', { width: canvasWidth, height: canvasHeight });
      console.log('Calculated absolute position:', { 
        x: absoluteX, 
        y: absoluteY, 
        width: absoluteWidth, 
        height: absoluteHeight 
      });
      
      // Load SVG and position it according to database data
      loadSVGFromString(svgString).then(({ objects, options }) => {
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
          selectable: true
        });
        
        canvas.add(obj);
        canvas.renderAll();
        console.log('Seat rendered successfully from database');
      }).catch(error => {
        console.error('Error loading SVG for database seat:', error);
      });
    } catch (error) {
      console.error('Error in renderIcon:', error);
    }
  }

  // Add icon to canvas
  function addIcon() {
    if (!canvas) {
      console.error('Canvas not initialized');
      return;
    }
    
    try {
      // Use a simple SVG that Fabric.js can reliably parse
      const svgString = `<svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 100 100" width="24" fill="#f31b1bff"><path d="M160-120v-240h640v240h-80v-160H240v160h-80Zm20-280q-25 0-42.5-17.5T120-460q0-25 17.5-42.5T180-520q25 0 42.5 17.5T240-460q0 25-17.5 42.5T180-400Zm100 0v-360q0-33 23.5-56.5T360-840h240q33 0 56.5 23.5T680-760v360H280Zm457.5-17.5Q720-435 720-460t17.5-42.5Q755-520 780-520t42.5 17.5Q840-485 840-460t-17.5 42.5Q805-400 780-400t-42.5-17.5ZM360-480h240v-280H360v280Zm0 0h240-240Z"/></svg>`
      
      // Fabric.js v7 uses Promise-based API
      loadSVGFromString(svgString).then(({ objects, options }) => {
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
            selectable: true
            });

  canvas.add(obj);
  canvas.renderAll();
      }).catch(error => {
        console.error('Error loading SVG:', error);
      });
    } catch (error) {
      console.error('Error in addIcon:', error);
    }
  }

  // Initialize canvas
  useEffect(() => {
    if (!canvasRef.current) return;
    
    // Make canvas responsive to container size
    const updateCanvasSize = () => {
      const container = canvasRef.current.parentElement;
      const containerWidth = container.clientWidth;
      const containerHeight = window.innerHeight * 0.7; // 70% of viewport height
      
      // Set canvas size based on container, maintaining aspect ratio
      const canvasSize = Math.min(containerWidth - 40, containerHeight);
      
      canvasRef.current.width = canvasSize;
      canvasRef.current.height = canvasSize;
      
      // Update fabric canvas dimensions
      if (canvas) {
        canvas.setDimensions({
          width: canvasSize,
          height: canvasSize
        });
        canvas.renderAll();
      }
    };
    
    const instance = new Canvas(canvasRef.current, {
      width: 400,
      height: 400,
    });
    instance.backgroundColor = '#fff';
    instance.renderAll();
    setCanvas(instance);
    
    // Initial size update
    updateCanvasSize();
    
    // Handle window resize
    window.addEventListener('resize', updateCanvasSize);
    
    // Simulate page refresh - render existing layout from database
    setTimeout(() => {
      renderIcon();
    }, 100);
    
    return () => {
      window.removeEventListener('resize', updateCanvasSize);
      instance.dispose();
    };
  }, []);
  
  return (
    <div className="container">
      <div className="button-container">
        {/* Add button */}
        <button onClick={addIcon}>Add</button>
        {/* Render from database button */}
        <button onClick={renderIcon}>Render from DB</button>
      </div>
      <div className="canvas-container">
        <canvas id="canvas" ref={canvasRef}></canvas>
      </div>
    </div>
  );
}

export default App;
