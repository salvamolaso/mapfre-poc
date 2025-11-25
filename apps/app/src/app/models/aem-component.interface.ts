/**
 * Base class for AEM Content Fragment components
 */
export class AEMComponent {
  _path: string = '';
  __typename: string = '';
  Component?: any;

  constructor(data?: Partial<AEMComponent>) {
    if (data) {
      Object.assign(this, data);
    }
  }
}