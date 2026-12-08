---
title: "Cloud Concepts"
---

## Intro

**Cloud computing** is the delivery of computing services over the internet. Services include common *IT infrastructure* such as VMs, storage, databases, networking, IoT, ML/AI.

> [!EXAMPLE] 
> Retail team expects high traffic during seasonal launch. Instead of buying and configuring extra physical servers months in advanced, they can deploy additional **computing capacity** in cloud for the launch period and scale down afterward.
> 

Basic services protivded by cloud providers:

| Service        | Definition                                    |
| -------------- | --------------------------------------------- |
| Computer Power | How much processing your computer can do.     |
| Storage        | Volume of data you can store on your computer |

This allows **on-demand provisioning**.

## Shared Responsibility Model

The **Shared Responsibility Model** is a security framework that divides cloud responsibilities and protection duties between the cloud service provider (CSP) and the consumer.

In a trad. on-premise datacenter, your teams is responsible for physical space, security, and maintaining/replacing servers if anything happens.

W/ shared responsibility model, these responsibilities is divided between the CSP and consumer.

- The CSP is responsible for physical security, power, cooling, network connectivity, storage, hardware, etc.
- The consumer is responsible for data and information stored on the cloud, and access security.

In some cases, responsibility depends on the situation. 

> [!EXAMPLE] SQL DB on the cloud
> If you're using a cloud SQL database, the CSP is responsible for maintaining the database. But the you (the consumer) is responsible for the data that's being stored/ingested into the database. 

The shared responsibility model is heavily tied into the **cloud service types** IaaS, PaaS, and SaaS. 

![](./assets/shared-responsibility-model.png)

| What always stays with you                                                      | What the CSP always owns | What depends on the service type |
| ------------------------------------------------------------------------------- | ------------------------ | -------------------------------- |
| Information/data stored on the cloud                                     | Physical datacenter      | Operating System                 |
| Devices allowed to connect                                                      | Physical network         | Network Controls                 |
| Accounts and identities of people, services, and devices within the environment | Physical hosts           | Applications                     |
|                                                                                 | Infrastructure           | Identity and access              |

> [!EXAMPLE] Identity and Access in PaaS, SaaS, and IaaS
> In PaaS and SaaS, identity and access is shared. You manage your own users, roles, and policies, while the provider runs the **authentication platform** (e.g. Microsoft Entra ID). IaaS, on the other hand, shifts entirely to provider as soon as you move off-premise to IaaS.

## Cloud Models

The **Cloud Models** define the deployment type of cloud resources. There are 3 main cloud models: private, public and hybrid.

![[cloud-deployment-models.png]]

> [!NOTE]+ Public Cloud
> Shared cloud computing environment built, controlled and maintained by a third-party provider (e.g. Azure/AWS). Resources delivered by these providers are available to multiple organizations/individuals. 
> 
> E.g. A student working on a school project can sign up for Azure, while a large bank may also use Azure.

> [!NOTE]+ Private Cloud
> This is a type of cloud environment that is used exclusively by a single organization/entity, hosted either on-premise or by a third-party vendor. It's controlled and maintained by the organization's internal IT team, but more expensive than public cloud.
> 
> E.g. The SCP foundation's Site-19 might have it's own dedicated on-site cloud infrastructure which they can provision (like storing secret enetity info only a handful within the site can access), but parties outside Site-19 cannot independently provision and use the cloud resources dedicated for Site-19 only.

> [!NOTE]- Hybrid Cloud
> Combination of public and private cloud.

### Differences

|**Public cloud**|**Private cloud**|**Hybrid cloud**|
|---|---|---|
|No capital expenditures to scale up|You have complete control over resources and security|Provides the most flexibility|
|Applications can be quickly provisioned and deprovisioned|Data isn't collocated with other tenants' data|You determine where to run your applications|
|You pay only for what you use|Hardware must be purchased for startup and maintenance|You control security, compliance, or legal requirements|
|You don't have complete control over resources and security|You are responsible for hardware maintenance and updates||
**Multicloud** is another scenario where an organization might use several cloud service providers (e.g. AWS, Azure, GCS). 

**Azure Arc** helps you manage your cloud environment regardless of the model type.

## Consumption-based Model

The **consumption-based model** is a pricing model where you pay for the resources you actually use, rather than paying for a fixed amount for ever.

> [!EXAMPLE] Title
> Imagine you run a cinema and host a website on MS Azure. Fewer people visit your website in May, so it uses fewer computing resources. But in June and July, blockbusters release and so does traffic (people booking their tickets), so you provision more computing resources and release them in August when traffic falls back down to normal.
> 
> In May you might be paying $500, but in June/July you'd be paying for $750 for the extra resources you're consuming.

---
### Capital Expenditure (CapEx) and Operational Expenditure (OpEx)

CapEx refers to up-front spending on physical infrastructure like servers, network hardware, and datacenter space. OpEx refers to ongoing spending on services over time. Because you pay for cloud services as you consume them, cloud computing is classified as an operational expense.

---

The consumption-based model offers several key benefits:

- No upfront costs for hardware or datacenter infrastructure.
- No need to purchase and manage capacity that may go underutilized.
- The ability to add resources when demand increases.
- The ability to release resources when demand decreases.

With a traditional datacenter, you estimate future resource needs in advance. Overestimate, and you overspend on infrastructure that sits idle. Underestimate, and your applications suffer degraded performance. Fixing the problem means ordering, installing, and provisioning additional hardware, power, and cooling.

In a cloud-based model, you adjust resources to match actual demand. Add virtual machines when you need more capacity; remove them when demand drops. You pay only for what you use, not for idle capacity. In practice, you can scale out during peak demand and scale back in when traffic subsides.

Cloud providers use a pay-as-you-go pricing model. You typically pay only for the services you consume, which helps you:

- Plan and manage operating costs.
- Run infrastructure more efficiently.
- Scale as workload needs change.

The cloud provider maintains the underlying infrastructure, including power, cooling, hardware, and networking, so you can focus on solving business problems and delivering new capabilities to your users.




