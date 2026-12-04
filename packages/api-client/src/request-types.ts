type QueryWithout<Query, Keys extends PropertyKey> = [NonNullable<Query>] extends [never]
  ? never
  : keyof Omit<NonNullable<Query>, Keys> extends never
    ? never
    : Omit<NonNullable<Query>, Keys>;
export type LegacyRequest<Options, CanonicalKeys extends PropertyKey> = {
  [Key in keyof Options]: Key extends 'params'
    ? {
        [Parameter in keyof NonNullable<Options[Key]>]: Parameter extends 'query'
          ? QueryWithout<NonNullable<Options[Key]>[Parameter], CanonicalKeys>
          : NonNullable<Options[Key]>[Parameter];
      }
    : Options[Key];
};
