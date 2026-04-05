declare module "@/lib/convexStorage" {
  const convexStorage: {
    getItem(key: string): Promise<string | null>;
    setItem(key: string, value: string): Promise<void>;
    removeItem(key: string): Promise<void>;
  };
  export default convexStorage;
}
