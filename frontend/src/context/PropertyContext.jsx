import { createContext, useContext, useState } from "react";
import {
  getAllPropertiesRequest,
  getPropertiesRequest,
  getPropertyByIdRequest,
  createPropertyRequest,
  updatePropertyRequest,
  deletePropertyRequest,
  getMyPropertiesRequest
} from "../api/property";

const PropertyContext = createContext();
export const useProperties = () => useContext(PropertyContext);

export function PropertyProvider({ children }) {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);

  const getAllProperties = async () => {
    try {
      setLoading(true);
      const res = await getAllPropertiesRequest();
      setProperties(res.data);
    } catch (error) {
      console.error("Error cargando propiedades:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProperties = async (filters = {}) => {
    setLoading(true);
    try {
      const res = await getPropertiesRequest(filters);
      setProperties(res.data);
      return res.data;
    } catch (error) {
      console.error("Error fetching properties:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getMyProperties = async () => {
    setLoading(true);
    try {
      const res = await getMyPropertiesRequest();
      setProperties(res.data);
      return res.data;
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getPropertyById = async (id) => {
    setLoading(true);
    try {
      const res = await getPropertyByIdRequest(id);
      return res.data;
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const createProperty = async (data) => {
    setLoading(true);
    try {
      const res = await createPropertyRequest(data);
      setProperties(prev => [res.data, ...prev]);
      return res.data;
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateProperty = async (id, data) => {
    setLoading(true);
    try {
      const res = await updatePropertyRequest(id, data);
      setProperties(prev =>
        prev.map(p => (p._id === id ? res.data : p))
      );
      return res.data;
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteProperty = async (id) => {
    setLoading(true);
    try {
      await deletePropertyRequest(id);
      setProperties(prev => prev.filter(p => p._id !== id));
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <PropertyContext.Provider
      value={{
        properties,
        loading,
        getAllProperties,
        fetchProperties,
        getMyProperties,
        getPropertyById,
        createProperty,
        updateProperty,
        deleteProperty,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
}
