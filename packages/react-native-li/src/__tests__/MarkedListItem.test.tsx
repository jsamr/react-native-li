import React from 'react';
import { render } from '@testing-library/react-native';
import { ReactTestInstance } from 'react-test-renderer';
import { Text } from 'react-native';
import * as presets from '@jsamr/counter-style/presets';
import MarkedListItem from '../MarkedListItem';
import useMarkedList from '../useMarkedList';

function SingleItemList({ testID }: { testID?: string }) {
  const listProps = useMarkedList({ counterRenderer: presets.disc, length: 1 });
  return (
    <MarkedListItem {...listProps} index={0} testID={testID}>
      <Text>Lorem</Text>
    </MarkedListItem>
  );
}

describe('MarkedListItem', () => {
  it('should not set a testID on its container by default', () => {
    const { UNSAFE_getByType } = render(<SingleItemList />);
    const container = UNSAFE_getByType(MarkedListItem)
      .children[0] as ReactTestInstance;
    expect(container.props.testID).toBeUndefined();
  });
  it('should pass testID to its container', () => {
    const { getByTestId } = render(<SingleItemList testID="list-item" />);
    expect(getByTestId('list-item').props.style).toBeDefined();
  });
});
