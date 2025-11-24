import { NgModule } from '@angular/core';
import { RxViewComponentRegistryService } from '@helix/platform/view/api';

import { ViewComponentPropertyType } from '@helix/platform/view/api';

import { LifecycleComponent } from './runtime/lifecycle.component';
import { LifecycleDesignComponent } from './design/lifecycle-design.component';
import { LifecycleDesignModel } from './design/lifecycle-design.model';

@NgModule()
export class LifecycleRegistrationModule {
  constructor(
    private rxViewComponentRegistryService: RxViewComponentRegistryService
  ) {
    rxViewComponentRegistryService.register({
      type: 'comExampleSdkpruebasLifecycle',
      name: 'X_lifecycle',
      icon: 'arrows_cycle',
      group: 'SDK_COMPONENTES',
      component: LifecycleComponent,
      properties: [
        {
          name: 'recordDefinitionName',
          type: ViewComponentPropertyType.String
        },
        {
          name: 'selectionFieldId',
          type: ViewComponentPropertyType.String
        },
        {
          name: 'selectionValue',
          enableExpressionEvaluation: true
        },
        {
          name: 'statusList'
        }
      ],
      designComponent: LifecycleDesignComponent,
      designComponentModel: LifecycleDesignModel
    });
  }
}
