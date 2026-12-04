type QueryWithout<Query, Keys extends PropertyKey, Overrides extends object> = [
  NonNullable<Query>,
] extends [never]
  ? never
  : keyof (Omit<NonNullable<Query>, Keys | keyof Overrides> & Overrides) extends never
    ? never
    : Omit<NonNullable<Query>, Keys | keyof Overrides> & Overrides;
export type LegacyRequest<
  Options,
  CanonicalKeys extends PropertyKey,
  Overrides extends object = {},
> = {
  [Key in keyof Options]: Key extends 'params'
    ? {
        [Parameter in keyof NonNullable<Options[Key]>]: Parameter extends 'query'
          ? QueryWithout<NonNullable<Options[Key]>[Parameter], CanonicalKeys, Overrides>
          : NonNullable<Options[Key]>[Parameter];
      }
    : Options[Key];
};
