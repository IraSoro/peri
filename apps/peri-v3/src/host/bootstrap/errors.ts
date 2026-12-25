/** Thrown when the app cannot start */
export class BootstrapError extends Error {
  data: string | null;

  constructor(message: string, data: string | null) {
    super(message);
    this.data = data;
  }
}
