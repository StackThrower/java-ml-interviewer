# Processing Screens and Workflows: Workflow API fundamentals

## What workflows define
A document's lifecycle: states (based on a status field), transitions between states triggered by actions or events, which actions are available in each state, field states (enabled, disabled, required, hidden) per state, conditions, and dialogs. Since 2020 R2, base Acumatica documents define their workflows with this API, replacing automation steps.

## Defining a workflow in code (simplified)
```csharp
public class RouteMaint_Workflow : PXGraphExtension<RouteMaint>
{
    public override void Configure(PXScreenConfiguration config)
    {
        var context = config.GetScreenConfigurationContext<RouteMaint, DeliveryRoute>();
        context.AddScreenConfigurationFor(screen => screen
            .StateIdentifierIs<DeliveryRoute.status>()
            .AddDefaultFlow(flow => flow
                .WithFlowStates(states =>
                {
                    states.Add(RouteStatus.Planned, s => s.IsInitial()
                        .WithActions(a => a.Add(g => g.release, c => c.IsDuplicatedInToolbar())));
                    states.Add(RouteStatus.Released, s => s
                        .WithFieldStates(f => f.AddAllFields<DeliveryRoute>(fs => fs.IsDisabled())));
                })
                .WithTransitions(t =>
                    t.Add(tr => tr.From(RouteStatus.Planned).To(RouteStatus.Released).IsTriggeredOn(g => g.release))))
            .WithActions(a => a.Add(g => g.release)));
    }
}
```
The exact builder methods vary slightly by version, but the structure (screen configuration → flow → states, transitions, actions, field states) is consistent.

## Customizing base workflows
Use `UpdateScreenConfigurationFor` in an extension of the base workflow extension to add states (for example, "Pending Approval"), add transitions, attach actions to states, or change field states, without rewriting the whole workflow. Workflows can also be customized in the Customization Project Editor's workflow designer, which produces equivalent definitions.

## Conditions
Conditions (`context.Conditions.FromBql<Where<...>>()`) control action visibility, transitions (go to different states depending on data) and field states.

## Interview questions
- What did the workflow API replace?
- How would you add an approval state to the base Sales Orders workflow?
- Where do status-dependent field states belong when a workflow exists?
