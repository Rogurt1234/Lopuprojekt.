// The fetch helper's Readable/Writable key filter drops null-only properties:
// NonNullable<null> is never, which matches its opposite-direction marker.
// Directional markers preserve those keys and are unwrapped by the same helper.
// They exist only in TypeScript; no marker is sent or returned over HTTP.
type PreserveNull<Value, Direction extends '$read' | '$write'> = Value extends null
  ? { readonly [Key in Direction]: null }
  : Value extends object
    ? { [Key in keyof Value]: PreserveNull<Value[Key], Direction> }
    : Value;

export type WireOperation<Operation> = {
  [Key in keyof Operation]: Key extends 'responses'
    ? PreserveNull<Operation[Key], '$read'>
    : Key extends 'parameters' | 'requestBody'
      ? PreserveNull<Operation[Key], '$write'>
      : Operation[Key];
};
export type WirePaths<Paths> = {
  [Path in keyof Paths]: {
    [Method in keyof Paths[Path]]: WireOperation<Paths[Path][Method]>;
  };
};
