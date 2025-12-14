import React, { useState, useEffect } from "react";
import ArrayContainer from "./Components/ArrayContainer";
import Controls from "./Components/Controls";
import AlgorithmModal from "./Components/AlgorithmModal";

function App() {
  const [array, setArray] = useState([]);
  const [compare, setCompare] = useState([]);
  const [speed, setSpeed] = useState(300);
  const [sortedIndices, setSortedIndices] = useState([]);
  const [isSorted, setIsSorted] = useState(false);
  const [isSorting, setIsSorting] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
const [modalTitle, setModalTitle] = useState("");
const [modalCode, setModalCode] = useState("");


  useEffect(() => {
    generateNewArray();
  }, []);

  const generateNewArray = () => {
    const newArray = Array.from(
      { length: 10 },
      () => Math.floor(Math.random() * 100) + 5
    );
    setArray(newArray);
    setCompare([]);
    setSortedIndices([]);
    setIsSorted(false);
  };

  const showAlgorithmCode = (title, code) => {
  setModalTitle(title);
  setModalCode(code);
  setModalOpen(true);
};


  const bubbleSort = async () => {
    if (isSorting || isSorted) return;
    setIsSorting(true);
    let arr = [...array];
    let sorted = [];

    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        setCompare([j, j + 1]);

        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
        }

        await new Promise((resolve) => setTimeout(resolve, 1050 - speed));
      }
      sorted.push(arr.length - i - 1);
      setSortedIndices([...sorted]);
    }

    sorted.push(0);
    setSortedIndices([...sorted]);
    setCompare([]);
    setIsSorting(false);
    setIsSorted(true);
  };

  const selectionSort = async () => {
    if (isSorting || isSorted) return;
    setIsSorting(true);

    let arr = [...array];
    let sorted = [];

    for (let i = 0; i < arr.length; i++) {
      let minIdx = i;

      for (let j = i + 1; j < arr.length; j++) {
        setCompare([minIdx, j]);
        await new Promise((resolve) => setTimeout(resolve, 1050 - speed));
        if (arr[j] < arr[minIdx]) minIdx = j;
      }

      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        setArray([...arr]);
      }

      sorted.push(i);
      setSortedIndices([...sorted]);
    }

    setCompare([]);
    setIsSorting(false);
    setIsSorted(true);
  };

  const linearSearch = async (target) => {
    if (isSorting || isSearching) return;

    if (target === "" || isNaN(target)) {
      alert("Enter a valid number");
      return;
    }

    setIsSearching(true);
    let arr = [...array];

    for (let i = 0; i < arr.length; i++) {
      setCompare([i]);
      setSortedIndices([]);
      await new Promise((resolve) => setTimeout(resolve, 1050 - speed));

      if (arr[i] === target) {
        setSortedIndices([i]);
        setCompare([]);
        setIsSearching(false);
        return;
      }
    }

    setCompare([]);
    setIsSearching(false);
    alert("Value not found!");
  };

  const binarySearch = async (target) => {
    if (!isSorted) {
      alert("Sort first before using Binary Search");
      return;
    }

    if (target === "" || isNaN(target)) {
      alert("Enter a valid number");
      return;
    }

    if (isSorting || isSearching) return;

    setIsSearching(true);
    let arr = [...array];
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
      let mid = Math.floor((left + right) / 2);

      setCompare([mid]);
      setSortedIndices([]);
      await new Promise((resolve) => setTimeout(resolve, 1050 - speed));

      if (arr[mid] === target) {
        setSortedIndices([mid]);
        setCompare([]);
        setIsSearching(false);
        return;
      }

      if (arr[mid] < target) left = mid + 1;
      else right = mid - 1;
    }

    setCompare([]);
    setIsSearching(false);
    alert("Value not found!");
  };

  return (
    <div className="App">
      <h1>Sorting and Searching Visualizer</h1>

      <div className="main-container">
        <div className="array-container-wrapper">
          <ArrayContainer
            array={array}
            compare={compare}
            sortedIndices={sortedIndices}
          />
        </div>

        <Controls
          generateNewArray={generateNewArray}
          bubbleSort={bubbleSort}
          selectionSort={selectionSort}
          speed={speed}
          setSpeed={setSpeed}
          isSorted={isSorted}
          isSorting={isSorting}
          isSearching={isSearching}
          linearSearch={linearSearch}
          binarySearch={binarySearch}
           showAlgorithmCode={showAlgorithmCode} 
        />
      </div>
      <AlgorithmModal 
  isOpen={modalOpen} 
  onClose={() => setModalOpen(false)} 
  title={modalTitle} 
  code={modalCode} 
/>

    </div>
  );
}

export default App;
