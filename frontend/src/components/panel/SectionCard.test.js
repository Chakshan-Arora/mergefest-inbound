import { configureStore } from "@reduxjs/toolkit";
import { ThemeProvider } from "@mui/material";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import theme from "../../features/themeSlice";
import { api } from "../../services/api";
import { buildTheme } from "../../theme";
import SectionCard from "./SectionCard";

test("SectionCard keeps typed marks when sectionData reloads in the background", () => {
  const store = configureStore({
    reducer: { theme, [api.reducerPath]: api.reducer },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(api.middleware),
  });

  const { rerender } = render(
    <Provider store={store}>
      <ThemeProvider theme={buildTheme("Light")}>
        <SectionCard
          sectionData={{
            id: 5,
            marks: 10,
            comment: "Initial",
            section: { name: "DSA" },
          }}
        />
      </ThemeProvider>
    </Provider>,
  );

  const marksInput = screen.getByLabelText("marks");
  const commentInput = screen.getByLabelText("Comment");
  expect(marksInput).toHaveValue("10");
  expect(commentInput).toHaveValue("Initial");

  fireEvent.change(marksInput, { target: { value: "18" } });
  expect(marksInput).toHaveValue("18");

  rerender(
    <Provider store={store}>
      <ThemeProvider theme={buildTheme("Light")}>
        <SectionCard
          sectionData={{
            id: 5,
            marks: 12,
            comment: "Updated from server",
            section: { name: "DSA" },
          }}
        />
      </ThemeProvider>
    </Provider>,
  );

  expect(marksInput).toHaveValue("18");
  expect(commentInput).toHaveValue("Updated from server");
});
