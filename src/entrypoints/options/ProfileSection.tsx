import { type FormEvent, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input-group';
import { Textarea } from '@/components/ui/textarea';
import { splitList } from './App';
import { SettingsCard, SettingsStatusAlert, type Status } from './SettingsComponents';
import { PlusIcon, UserIcon, XIcon } from './SettingsIcons';

const SUGGESTED_SKILLS = [
  'TypeScript',
  'React',
  'Node.js',
  'Next.js',
  'GraphQL',
  'Tailwind CSS',
  'Python',
  'PostgreSQL',
  'APIs',
] as const;

const RATE_PRESETS = ['50', '75', '100', '125', '150'] as const;

export interface ProfileSectionProps {
  skills: string;
  setSkills: (skills: string) => void;
  fallbackRate: string;
  setFallbackRate: (rate: string) => void;
  fallbackRateError: string | null;
  profileDisabled: boolean;
  saveProfile: (event: FormEvent<HTMLFormElement>) => void;
  profileStatus: Status;
}

export function ProfileSection({
  skills,
  setSkills,
  fallbackRate,
  setFallbackRate,
  fallbackRateError,
  profileDisabled,
  saveProfile,
  profileStatus,
}: ProfileSectionProps) {
  const parsedSkills = useMemo(() => splitList(skills), [skills]);
  const availableSuggestedSkills = useMemo(
    () => SUGGESTED_SKILLS.filter((item) => !parsedSkills.includes(item)),
    [parsedSkills],
  );
  const trimmedRate = fallbackRate.trim();

  function handleAddSkillPreset(skillName: string) {
    if (parsedSkills.includes(skillName)) return;
    const separator = skills.trim().length === 0 ? '' : ', ';
    setSkills(`${skills.trim()}${separator}${skillName}`);
  }

  function handleRemoveSkill(skillToRemove: string) {
    const updated = parsedSkills.filter((item) => item !== skillToRemove);
    setSkills(updated.join(', '));
  }

  return (
    <SettingsCard
      id="profile"
      headingId="profile-heading"
      title="Your profile"
      description="Captured job rates remain primary; this rate is only a local fallback when none is posted."
      icon={UserIcon}
    >
      <form noValidate onSubmit={saveProfile}>
        <FieldGroup>
          <Field>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <FieldLabel htmlFor="profile-skills">Skills</FieldLabel>
              <span className="text-muted-foreground text-xs tabular-nums">
                {parsedSkills.length} {parsedSkills.length === 1 ? 'skill' : 'skills'} configured
              </span>
            </div>
            {/* unslop-anything-ignore placeholder-label */}
            <Textarea
              id="profile-skills"
              className="min-h-24"
              value={skills}
              onChange={(event) => setSkills(event.target.value)}
              placeholder="TypeScript, React, Node.js, GraphQL, APIs"
              aria-describedby="skills-help"
              disabled={profileDisabled}
            />
            <FieldDescription id="skills-help">
              Separate skills with commas or new lines.
            </FieldDescription>

            {parsedSkills.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-muted-foreground text-xs">Configured:</span>
                {parsedSkills.map((skill) => (
                  <Button
                    key={skill}
                    type="button"
                    variant="secondary"
                    size="xs"
                    disabled={profileDisabled}
                    onClick={() => handleRemoveSkill(skill)}
                    aria-label={`Remove skill ${skill}`}
                  >
                    <span>{skill}</span>
                    <XIcon className="size-3" />
                  </Button>
                ))}
              </div>
            )}

            {availableSuggestedSkills.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-muted-foreground text-xs">Add common skills:</span>
                {availableSuggestedSkills.map((item) => (
                  <Button
                    key={item}
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() => handleAddSkillPreset(item)}
                    disabled={profileDisabled}
                  >
                    <PlusIcon className="size-3" />
                    <span>{item}</span>
                  </Button>
                ))}
              </div>
            )}
          </Field>

          <Field data-invalid={Boolean(fallbackRateError)}>
            <FieldLabel htmlFor="fallback-rate">Fallback hourly rate (USD)</FieldLabel>
            <InputGroup className="max-w-xs">
              <InputGroupAddon align="inline-start">
                <InputGroupText>$</InputGroupText>
              </InputGroupAddon>
              <InputGroupInput
                id="fallback-rate"
                type="number"
                min="0"
                step="0.01"
                inputMode="decimal"
                value={fallbackRate}
                onChange={(event) => setFallbackRate(event.target.value)}
                placeholder="75.00"
                aria-invalid={Boolean(fallbackRateError)}
                aria-describedby={fallbackRateError ? 'rate-error rate-help' : 'rate-help'}
                disabled={profileDisabled}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupText>/hr</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
            {fallbackRateError && <FieldError id="rate-error">{fallbackRateError}</FieldError>}
            <FieldDescription id="rate-help">
              Leave blank if you prefer job fit calculations without an assumed minimum rate.
            </FieldDescription>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-muted-foreground text-xs">Presets:</span>
              {RATE_PRESETS.map((preset) => {
                const isSelected = trimmedRate === preset;
                return (
                  <Button
                    key={preset}
                    type="button"
                    variant={isSelected ? 'secondary' : 'outline'}
                    size="xs"
                    aria-pressed={isSelected}
                    onClick={() => setFallbackRate(preset)}
                    disabled={profileDisabled}
                  >
                    <span className="tabular-nums">${preset}/hr</span>
                  </Button>
                );
              })}
            </div>
          </Field>

          <div>
            <Button type="submit" size="default" disabled={profileDisabled}>
              Save profile
            </Button>
          </div>
        </FieldGroup>
        <SettingsStatusAlert status={profileStatus} />
      </form>
    </SettingsCard>
  );
}
