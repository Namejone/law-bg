const getLocalstorageData = () => {
  const localRowData = localStorage.getItem("bookings");
  if (localRowData) {
    return JSON.parse(localRowData);
  }
  return [];
};

const saveToLocalStorage = (id) => {
  const prevData = getLocalstorageData();
  const newData = [...prevData, id];
  const newDatas = JSON.stringify(newData);
  localStorage.setItem("bookings", newDatas);
};

export { saveToLocalStorage, getLocalstorageData };
