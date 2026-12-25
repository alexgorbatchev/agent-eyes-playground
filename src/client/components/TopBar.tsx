import { Button, Heading, Input, Text, ToggleGroup, ToggleGroupItem } from "@alexgorbatchev/shadcn";
import { ArrowDownIcon, ArrowLeftIcon, ArrowUpIcon, RotateCwIcon } from "lucide-react";
import type { ReactElement, SubmitEvent } from "react";
import type { ActionHandler } from "../types.ts";

interface ITopBarProps {
  url: string;
  isMobile: boolean;
  /** Puts the cursor in the address field, for a playground with no page open. */
  isAddressFocused: boolean;
  onUrlChange: (url: string) => void;
  onAction: ActionHandler;
}

export function TopBar({ url, isMobile, isAddressFocused, onUrlChange, onAction }: ITopBarProps): ReactElement {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (url.trim()) onAction({ kind: "goto", url });
  };

  return (
    <header
      data-testid="TopBar"
      className="flex flex-wrap items-center gap-x-4 gap-y-control-gap border-b border-border bg-card px-4 py-2.5"
    >
      <div className="flex items-baseline gap-2 whitespace-nowrap">
        <Heading level={1} size="sm">
          Cyclade-1
        </Heading>
        <Text size="sm" tone="muted" render={<span />}>
          local web perception
        </Text>
      </div>
      <form
        data-testid="TopBar--address"
        aria-label="Address"
        className="flex min-w-72 flex-1 items-center gap-control-gap"
        onSubmit={handleSubmit}
      >
        <Button
          type="button"
          variant="outline"
          size="icon"
          title="Back"
          aria-label="Back"
          onClick={() => onAction({ kind: "back" })}
        >
          <ArrowLeftIcon />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          title="Reload"
          aria-label="Reload"
          onClick={() => onAction({ kind: "reload" })}
        >
          <RotateCwIcon />
        </Button>
        <Input
          type="text"
          name="url"
          aria-label="Page address"
          placeholder="https://example.com"
          autoComplete="off"
          autoFocus={isAddressFocused}
          value={url}
          onValueChange={onUrlChange}
        />
        <Button type="submit">Go</Button>
      </form>
      <div className="flex items-center gap-control-gap">
        <ToggleGroup
          data-testid="TopBar--viewport"
          aria-label="Viewport"
          variant="outline"
          spacing={0}
          required
          value={[isMobile ? "mobile" : "desktop"]}
          onValueChange={(values) =>
            onAction({ kind: "viewport", preset: values.includes("mobile") ? "mobile" : "desktop" })
          }
        >
          <ToggleGroupItem value="desktop">Desktop</ToggleGroupItem>
          <ToggleGroupItem value="mobile">Mobile</ToggleGroupItem>
        </ToggleGroup>
        <div
          data-testid="TopBar--scroll"
          role="group"
          aria-label="Scroll the page"
          className="flex items-center gap-control-gap"
        >
          <Text size="sm" tone="muted" render={<span />}>
            Scroll
          </Text>
          <Button
            type="button"
            variant="outline"
            size="icon"
            title="Scroll up"
            aria-label="Scroll up"
            onClick={() => onAction({ kind: "scroll", direction: "up" })}
          >
            <ArrowUpIcon />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            title="Scroll down"
            aria-label="Scroll down"
            onClick={() => onAction({ kind: "scroll", direction: "down" })}
          >
            <ArrowDownIcon />
          </Button>
        </div>
      </div>
    </header>
  );
}
