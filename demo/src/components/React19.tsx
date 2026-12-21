
import {
  createContext,
  Suspense,
  use,
  useActionState,
  useContext,
  useOptimistic,
  useRef,
  useState,
} from "react";

import { useFormStatus } from "react-dom";

// 1. Context
const ThemeContext = createContext("light");

type Product = {
  id: number;
  name: string;
};

// 2. Simulate an API request
async function saveProduct(name: string): Promise<Product> {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return { id: Date.now(), name };
}

// 3. Action and useActionState
type ActionState = {
  message: string;
  product: Product | null;
};

const initialState: ActionState = {
  message: "",
  product: null,
};

async function productAction(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const name = String(formData.get("name") ?? "").trim();

  if (!name) {
    return { message: "Enter a product name.", product: null };
  }

  try {
    const product = await saveProduct(name);

    return {
      message: "Product saved successfully!",
      product,
    };
  } catch {
    return { message: "Failed to save product.", product: null };
  }
}

// 4. useFormStatus
function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Saving..." : "Add Product"}
    </button>
  );
}

// 5. Promise for use() + Suspense
const productInfoPromise = new Promise<string>((resolve) => {
  setTimeout(() => resolve("Product information loaded!"), 1000);
});

function ProductInfo() {
  const info = use(productInfoPromise);
  return <p>{info}</p>;
}

// 6. ref as a prop (React 19)
function FocusButton({
  ref,
}: {
  ref: React.Ref<HTMLButtonElement>;
}) {
  return (
    <button ref={ref} onClick={() => alert("Ref works!")}>
      Test Ref
    </button>
  );
}

// 7. Main component
export default function App() {
  const theme = "light";
  const inputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");

  const [state, formAction, isPending] = useActionState(
    productAction,
    initialState
  );

  const [products, setProducts] = useState<Product[]>([]);

  const [optimisticProducts, addOptimisticProduct] =
    useOptimistic(products);

  const contextTheme = useContext(ThemeContext);

  async function handleAction(formData: FormData) {
    const productName = String(formData.get("name") ?? "").trim();

    if (!productName) return;

    // Show immediately before API completes
    addOptimisticProduct([
      ...products,
      { id: Date.now(), name: productName },
    ]);

    // Submit through useActionState
    const result = await formAction(formData);

    if (result.product) {
      setProducts((previous) => [...previous, result.product!]);
      setName("");
    }
  }

  return (
    <ThemeContext value={theme}>
      <main>
        {/* 8. Document metadata */}
        <title>React 19 Demo</title>
        <meta
          name="description"
          content="React 19 features demonstration"
        />

        <h1>React 19 Features Demo</h1>

        <p>Theme: {contextTheme}</p>

        {/* Actions + useActionState + useFormStatus */}
        <form action={handleAction}>
          <input
            ref={inputRef}
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter product name"
          />

          <SubmitButton />

          {isPending && <p>Action is pending...</p>}

          <p aria-live="polite">{state.message}</p>
        </form>

        {/* Optimistic UI */}
        <h2>Products</h2>

        <ul>
          {optimisticProducts.map((product) => (
            <li key={product.id}>{product.name}</li>
          ))}
        </ul>

        {/* use + Suspense */}
        <Suspense fallback={<p>Loading product information...</p>}>
          <ProductInfo />
        </Suspense>

        {/* Ref as prop */}
        <FocusButton ref={inputRef} />
      </main>
    </ThemeContext>
  );
}
