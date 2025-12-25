import { render } from '@testing-library/react';

import ContractBasedDevContratClient from './contrat-client';

describe('ContractBasedDevContratClient', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ContractBasedDevContratClient />);
    expect(baseElement).toBeTruthy();
  });
});
