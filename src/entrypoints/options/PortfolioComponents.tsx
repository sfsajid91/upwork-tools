import type { FormEvent, RefObject } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Item, ItemActions, ItemContent, ItemTitle } from '@/components/ui/item';
import type { PortfolioEntry } from '../../lib/storage';
import { isHttpPortfolioUrl } from './App';
import { SettingsStatusAlert, type Status } from './SettingsComponents';
import { ExternalLinkIcon, PencilIcon, PlusIcon, TrashIcon, XIcon } from './SettingsIcons';

export type PortfolioDraft = { title: string; skills: string; tags: string; url: string };

export function PortfolioItemCard({
  entry,
  index,
  isEditing,
  disabled,
  onEdit,
  onDelete,
}: {
  entry: PortfolioEntry;
  index: number;
  isEditing: boolean;
  disabled: boolean;
  onEdit: (index: number) => void;
  onDelete: (index: number) => void | Promise<void>;
}) {
  return (
    <Item
      render={<li />}
      variant={isEditing ? 'ledger-active' : 'ledger'}
      size="ledger"
      className="flex-col items-start justify-between sm:flex-row sm:items-start"
    >
      <ItemContent className="min-w-0">
        <ItemTitle>
          <span>{entry.title}</span>
          {isEditing && <Badge variant="success">Editing</Badge>}
        </ItemTitle>

        <div className="flex flex-wrap items-center gap-1.5">
          {entry.skills.map((skill) => (
            <Badge key={skill} variant="neutral">
              {skill}
            </Badge>
          ))}
          {entry.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              #{tag}
            </Badge>
          ))}
          {entry.skills.length === 0 && entry.tags.length === 0 && (
            <span className="text-muted-foreground text-xs">No skills or tags listed</span>
          )}
        </div>

        {entry.url && (
          <div>
            <a
              href={entry.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open link for ${entry.title}`}
              className="inline-flex min-h-6 max-w-full items-center gap-1.5 break-all text-primary text-xs underline underline-offset-4 hover:text-primary/80"
            >
              <span>{entry.url}</span>
              <ExternalLinkIcon className="size-3 shrink-0" />
            </a>
          </div>
        )}
      </ItemContent>

      <ItemActions className="shrink-0 self-end sm:self-start">
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={() => onEdit(index)}
          disabled={disabled}
          aria-label={`Edit ${entry.title}`}
        >
          <PencilIcon className="size-3" />
          <span>Edit</span>
        </Button>

        <AlertDialog>
          <AlertDialogTrigger
            render={
              <Button
                type="button"
                variant="destructive"
                size="xs"
                disabled={disabled}
                aria-label={`Remove ${entry.title}`}
              />
            }
          >
            <TrashIcon className="size-3" />
            <span>Remove</span>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Remove portfolio entry?</AlertDialogTitle>
              <AlertDialogDescription>
                This permanently removes “{entry.title}” and its skills, tags, and link from local
                settings.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={() => void onDelete(index)}>
                Remove entry
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </ItemActions>
    </Item>
  );
}

export function PortfolioDraftForm({
  draft,
  onChangeDraft,
  editingIndex,
  disabled,
  onSubmit,
  onCancel,
  status,
  titleError,
  urlError,
  titleInputRef,
}: {
  draft: PortfolioDraft;
  onChangeDraft: (draft: PortfolioDraft) => void;
  editingIndex: number | null;
  disabled: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  status: Status;
  titleError: string | null;
  urlError: string | null;
  titleInputRef?: RefObject<HTMLInputElement | null>;
}) {
  const isEditing = editingIndex !== null;
  const trimmedUrl = draft.url.trim();
  const isUrlFormatInvalid = trimmedUrl.length > 0 && !isHttpPortfolioUrl(trimmedUrl);
  const displayedUrlError =
    urlError ?? (isUrlFormatInvalid ? 'Use an http:// or https:// portfolio URL.' : null);

  return (
    <form noValidate className="space-y-4" onSubmit={onSubmit}>
      <div className="space-y-0.5">
        <h3 className="font-semibold text-foreground text-sm">
          {isEditing ? 'Edit portfolio entry' : 'Add portfolio entry'}
        </h3>
        <p className="text-muted-foreground text-xs">
          {isEditing
            ? 'Update this project’s title, skills, tags, or link.'
            : 'Matched locally against job skills and requirements.'}
        </p>
      </div>

      <FieldGroup>
        <Field data-invalid={Boolean(titleError)}>
          <FieldLabel htmlFor="portfolio-title">
            Title{' '}
            <span className="text-destructive" aria-hidden="true">
              *
            </span>
          </FieldLabel>
          <Input
            ref={titleInputRef}
            id="portfolio-title"
            value={draft.title}
            onChange={(event) => onChangeDraft({ ...draft, title: event.target.value })}
            placeholder="e.g. B2B Billing & Usage Ledger"
            aria-required="true"
            aria-invalid={Boolean(titleError)}
            aria-describedby={titleError ? 'portfolio-title-error' : undefined}
            disabled={disabled}
          />
          {titleError && <FieldError id="portfolio-title-error">{titleError}</FieldError>}
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="portfolio-skills">Skills</FieldLabel>
            <Input
              id="portfolio-skills"
              value={draft.skills}
              onChange={(event) => onChangeDraft({ ...draft, skills: event.target.value })}
              placeholder="React, TypeScript, PostgreSQL"
              aria-describedby="portfolio-skills-help"
              disabled={disabled}
            />
            <FieldDescription id="portfolio-skills-help">
              Comma-separated skills matched against job requirements.
            </FieldDescription>
          </Field>

          <Field>
            <FieldLabel htmlFor="portfolio-tags">Tags</FieldLabel>
            <Input
              id="portfolio-tags"
              value={draft.tags}
              onChange={(event) => onChangeDraft({ ...draft, tags: event.target.value })}
              placeholder="SaaS, Full-stack, API"
              aria-describedby="portfolio-tags-help"
              disabled={disabled}
            />
            <FieldDescription id="portfolio-tags-help">
              Project domains, architectures, or industries.
            </FieldDescription>
          </Field>
        </div>

        <Field data-invalid={Boolean(displayedUrlError)}>
          <FieldLabel htmlFor="portfolio-url">
            URL <span className="font-normal text-muted-foreground">(optional)</span>
          </FieldLabel>
          <Input
            id="portfolio-url"
            type="url"
            inputMode="url"
            value={draft.url}
            onChange={(event) => onChangeDraft({ ...draft, url: event.target.value })}
            placeholder="https://example.com/project"
            aria-invalid={Boolean(displayedUrlError)}
            aria-describedby={
              displayedUrlError ? 'portfolio-url-error portfolio-url-help' : 'portfolio-url-help'
            }
            disabled={disabled}
          />
          {displayedUrlError && (
            <FieldError id="portfolio-url-error">{displayedUrlError}</FieldError>
          )}
          <FieldDescription id="portfolio-url-help">
            Optional http:// or https:// link stored as plain text.
          </FieldDescription>
        </Field>

        <div className="flex flex-wrap items-center gap-2">
          <Button type="submit" size="default" disabled={disabled}>
            {!isEditing && <PlusIcon className="size-3.5" />}
            <span>{isEditing ? 'Save changes' : 'Add portfolio entry'}</span>
          </Button>
          {isEditing && (
            <Button
              type="button"
              variant="outline"
              size="default"
              onClick={onCancel}
              disabled={disabled}
            >
              <XIcon className="size-3.5" />
              <span>Cancel</span>
            </Button>
          )}
        </div>
      </FieldGroup>

      <SettingsStatusAlert status={status} />
    </form>
  );
}
