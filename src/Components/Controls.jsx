import React from "react";
import "../App.css";

export default function Controls({
  generateNewArray,
  bubbleSort,
  selectionSort,
  speed,
  setSpeed,
  isSorted,
  isSorting,
  isSearching,
  linearSearch,
  binarySearch,
  showAlgorithmCode
}) {
  const handleSearch = (searchFn) => {
    const valInput = document.getElementById("searchValue").value;
    if (valInput === "") {
      alert("Please enter a value to search!");
      return;
    }
    const val = Number(valInput);
    searchFn(val);
  };

  return (
    <div className="buttons">
      <div className="controls-left">
        <button onClick={generateNewArray} className="control-btn">
          Generate New Array
        </button>

        <button
          onClick={bubbleSort}
          className="control-btn"
          disabled={isSorting || isSorted || isSearching}
        >
          Bubble Sort
        </button>

        <button
          onClick={selectionSort}
          className="control-btn"
          disabled={isSorting || isSorted || isSearching}
        >
          Selection Sort
        </button>

        <button
          className="control-btn"
          disabled={isSorting || isSearching}
          onClick={() => handleSearch(linearSearch)}
        >
          Linear Search
        </button>

        <button
          className="control-btn"
          disabled={isSorting || isSearching}
          onClick={() => handleSearch(binarySearch)}
        >
          Binary Search
        </button>

        <button
          className="control-btn"
          onClick={() =>
            showAlgorithmCode(
              "Bubble Sort",
              `for i from 0 to n-1:
  for j from 0 to n-i-1:
    if arr[j] > arr[j+1]:
      swap arr[j] and arr[j+1]`
            )
          }
        >
          View Bubble Sort Code
        </button>

        <button
          className="control-btn"
          onClick={() =>
            showAlgorithmCode(
              "Selection Sort",
              `for i from 0 to n-1:
  minIndex = i
  for j from i+1 to n:
    if arr[j] < arr[minIndex]:
      minIndex = j
  swap arr[i] and arr[minIndex]`
            )
          }
        >
          View Selection Sort Code
        </button>

        <button
          className="control-btn"
          onClick={() =>
            showAlgorithmCode(
              "Linear Search",
              `for i from 0 to n-1:
  if arr[i] == target:
    return i
return -1`
            )
          }
        >
          View Linear Search Code
        </button>

        <button
          className="control-btn"
          onClick={() =>
            showAlgorithmCode(
              "Binary Search",
              `left = 0
right = n-1
while left <= right:
  mid = (left + right) // 2
  if arr[mid] == target:
    return mid
  elif arr[mid] < target:
    left = mid + 1
  else:
    right = mid - 1
return -1`
            )
          }
        >
          View Binary Search Code
        </button>
      </div>

      <div className="controls-right">
        <label>
          Speed:
          <input
            type="range"
            min="50"
            max="1000"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </label>

        <label>
          Search:
          <input type="number" id="searchValue" />
        </label>
      </div>
    </div>
  );
}
