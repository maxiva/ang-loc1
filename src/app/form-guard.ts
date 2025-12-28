import {CanDeactivateFn} from '@angular/router';
import {Details} from './user/details/details';

export const formGuard: CanDeactivateFn<Details> = (component, currentRoute, currentState, nextState) => {
  return component.hasUnsavedChanges()? confirm('Are you sure you want to leave?') : true;
};
