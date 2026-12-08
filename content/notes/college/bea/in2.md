---
title: IA2 Important Questions
---

**Important Questions**

1. Enterprise and principles (Module 3, comes under **Logical Architecture** in *"Blueprint of an Enterprise Application"*)
2. HRMS (Module 3, comes under **Infrastructure Architecture** in *"Blueprint of an Enterprise Application"* [Page 18, 100-111])
3. Unit testing (Module 4)
4. ERP system (Module 5, comes under **System Testing** in *Testing Levels of Enterprise Applications*)
5. Sql injection and XSS (Module 5, comes under **Injection Attacks** in *"Penetration Testing"* [Slide 48-51])
6. Scenario based investigation question

[Course material](https://mega.nz/folder/eOJylTQK#j28W_S0airWhOcqKyL01Mw)

---

## Enterprise and Principles

![](./assets/layers.png)

**Layers of Enterprise Application Architecture and their roles**:

1. **Presentation Layer**: Provides interface between user and application. Handles user input and displays output. (E.g. webpages built with HTML, CSS, JS, mobile apps, etc.)
2. **Application Layer**: Implements core business rules and workflows of the application. Processes user requests and coordinate data b/w presentation and data layers.
3. **Data Access Layer**: Commnicates with the database to perform CRUD operations (read, insert, update, delete data). (E.g. JDBC)
4. **Database Layer**: Stores and manages application's data. Ensures consistency and security. (E.g. MySQL, MongoDB)
5. **Integration Layer**: Facilitates communication b/w application & externals services/APIs. (E.g. REST/SOAP API, message brokers like Kafka)
6. **Security Layer**: Encures confidentiality, integrity, availability, authentication & authorization across all layers. (E.g. OAUth2, SSL/TLS encryption)
7. **Infrastructure Layer**: Provide servers and hosting to run and scale the app. Handles networking, load balancing, application runtime, deployment, scalability. (E.g. AWS EC2, Kubernetes clusters, Docker containers, Apache Tomcat web server).

---

## Infrastructure Architecture: HRMS (Human Resource Management System)

>[!note]- Pre-requisite: Blueprint of an Enterprise Application
> An enterprise application consists of 4 architectural viewpoints/perspectives:
>1. **Logical architecture**: What does the application do and what are its functional building blocks? (independent of specific technology)
>2. **Technical architecture**: How will the application be implemented? Technologies, frameworks and programming languages used.
>3. **Data architecture**: Data assets (what data it needs), data model (how is it structured), data flow and database design.
>4. **Infrastructure architecture**: Hardware, servers, network, and supporting software required to run the application.

![](./assets/hrms)

![](./assets/hrms.png)

![](./assets/ia_diagram_light.png)

###### Networking and Communications

1. **DNS**: Translate domain name to IP address; enabled global access to HR portal.
2. **Load balancer**: Distributes high-volumn network traffic to prevent crash during peak payroll processing.
3. **Cluster**: Ensure high availability; if one server fails, another takes over.
4. **Firewall & DMZ**: Keeps public web server in DMZ and hides sensitive payroll database behind strict firewalls.

###### IT Hardware and Software

1. **Servers**: Web server (frontend & UI), Application server (logic for payroll/reviews), database server (employee records, etc.)
2. **Storage Area Network (SAN)**: High-speed, dedicated storage for heavy files like employee IDs and contracts.
3. **Directory server**: Handles employee logins (SSO)
4. **Virtualization**: Runs multiple virtual servers on fewer physical machines to save hardware.

###### Middleware

1. **Message Oriented Middleware (MOM)**: Sends background alerts (e.g. notify IT to prepare a laptop when HR adds new hire)
2. **RPC Middleware**: Connect HR system with finance and admin system in real time.

###### Policies and Management

1. **Security & Access**: Controll who is allowed to view private salary and review controls.
2. **Backup & Recovery**: Regularly saves copies of financial and legal documents so data is never lost.

---

## Unit testing: LoMS (Loan Management System)

>[!note]+ Theory
>**Unit testing** is the first testing activity in the Software Development Lifecycle (SDLC), in which individual units of a software, such as methods, classes, or modules are tested independently before they're integrated.
>
>The objectives of unit testing is the **detect bugs early**, verify individual components, reduce debugging costs, improve software reliability and prevent errors from propagating into later development stages.
> The two types of unit testing are:
>1. **Manual unit testing**: Where developer manually executes test cases and checks the results.
>2. **Automated unit testing**: Testing is performed using testing frameworks and tools.
>
>Unit testing is divided into 3 steps:
>1. **Test planning**: This is where **what needs to be tested and by whom** is identified. Involves prerequisites, assumptions and pass/fail criteria.
>2. **Test cases and test data preparation**: This is where the **conditions to verify a functionality and the data tested with those conditions** are identified. The input data is specified, with its expected result, actual (observed) result, pass/fail flag and iteration number, along with the test case description.
>3. **Execution and bug fixing**: Test cases are executed and if bugs are present ($\text{Observer result} \neq \text{Expected results}$), bug is fixed bu refractoring the code. And tests are executed again.

>[!info]- Loan Management System (LoMS)
> A loan management system is an enterprise application used by banks and financial institutions to manage the entire lifecycle of a loan, from the moment a customer applies for one until the load is fully paid by them.
>
> First the customer applies for a load by submitting their personal details, income proof (e.g. salary slips), emplyment information, etc. Then the load evaluates the customer's application by checking their credit score, income, debts and eligibility. The bank then either approves/rejects the application and determines the interest rate and load duration. The amount is then transferred to the customer's bank account and the system calculates monthly EMIs, payments and maintains outstanding balances. Once the customer repays everything, the loan is marked as closed.

![](./assets/loms.png)

**Explain how proper unit testing would have prevented these repeated integration failures**:

1. **Early bug detection**: Finds and fixes login errors inside individual modules using unit test cases before modules are integrated. Prevents errors from propagating to lates stages.
2. **Thorough functional verification**: Check all functional aspects (positive/negative inputs, loops, control flow, edge cases) to ensure each module behaves correctly in isolation. Prevents unexpected behavior during integration.
3. **Test planning**: Specifies what to test, by whom, and pass/fail criterias. Ensures no modules are left untested before integration.
4. **Well defined test cases and test data**: Documents test cases (input data, expected result, actual result, pass/fail flags, etc.) to ensure complete coverage of unit's internal logic. Ensures bugs are catches during execution, before integration.
5. **Iterative execution and bug fixing before integration**: Run tests and fixs bugs repeatedly until code is stable and bug-free before integration.

---

## ERP System (System Testing)

![](./assets/systemt.png)

###### System Testing Strategy

**Test Strategy** is the overall plan for testing an ERP system. Strategy components:

1. Define test strategy
2. Identify test environment
3. Plan system test
4. V-Model alignment
4. Design test data
5. Defect management plan
6. Module interaction coverage (ERP)
7. Business rule validation (ERP)
8. Regression testing scope (ERP)
9. NFR alignment (ERP)

Additionally, there are 8 **testing types**:

1. **Functional testing**: Check if features work per business rules. (e.g. billing calculations)
2. **Integration testing**: Checks data flow b/w ERP modules. 
3. **System testing**: Test complete ERP system end-to-end.
4. **Performance testing**: Checks speed and stability under heavy user load.
5. **Security testing**: Protect sensitive company data from unauthorized access.
6. **Usability testing*: Ensures screens are easy for employees to use.
7. **Globalization testing**: Check support for multiple languages, currencies and tax laws.
8. **Interface testing**: Checks connections with external softwares. (e.g. banking apps)
9. **Non-Functional testing**: Tests system quality. (e.g. speed, security, reliability)
10. **Black box testing**: Test i/o from user's view w/o looking at code.
11. **White box testing**: Tests internal code structure and logic. 

---

## SQL Injection and XSS (Penetration Testing)

>[!note]+ Theory
> **Penetration testing** is a form of black-box testing performed by cybersecurity practicioners without having any prior knowledge of the internal system. This is done to indeintify vulnerabilities in systems before it can be exploited by attackers.
>
> There are two types of methodologies: **automated testing** where tools are used to identify common vulnerabilities, and **manual testing** where testers investigate the vulnerabilities themselves which tools may miss. 
>
>---
> **SQL injection** is a security vulnerability where an attacker inserts malicious SQL input into an application's input fields to manipulate database query. E.g. A vulnerable banking application queriwa a database with information provided through the login form:
>```sql
>SELECT * FROM users WHERE username = 'INPUT' AND password = 'PASSWORD';
>```
>An attacker would use the payload query:
>```sql
>admin' --
>```
> This selects the user with username admin while commenting out the rest of the query:
>```sql
>SELECT * FROM users WHERE username = 'admin' -- AND password = 'PASSWORD';
>```
>---
> **Cross-Site Scripting (XSS)** is a vulnerability where an attacker injects malicious scripts into a web application. When another user views the affected page, the browser may execute the injected script.
>
> Imagine a vulnerable application which directly renders the submitted input as HTML. An attacker submits HTML such as:
>```html
><iframe src="https://example.com"></iframe>
>```
> If the application fails to neutralize the HTML, the browser interprets it as an actual iframe rather than displaying it as text. In an actual XSS attack, malicious scripts can steal user session cookies which an attacker can use to gain unauthorized access to their session, etc.
>
>---
>SQLi can be prevented with input validation (checking input format and rejecting invalid data) and by avoiding dynamic SQL. XSS can be prevented with output encoding (convert special HTML characters into safe representation like `&lt;`), input validation and security filters.

![](./assets/sqli_xss.png)

**Security Vulnerabilities in LoMS**

1. **Injection Attacks** (e.g. SQLi, prompt injection): Attackers insert malicious code into input fields to modify queries, bypass authentication and steal data. Prevented by sanitizing user input.
2. **Cross-Site Scripting (XSS)**: Attackers inject malicious scripts via form fields that run in the user's browser. e.g. `console.log("XSS'd");`. Prevented using output encoding and frameworks like struts.
3. **Broken Authentication and Session Management**: Weak login or session ID lets attackers hijack sessions or bypass login. Prevented using built-in framework authentication and secure session handling.
4. **Insecure Data Storage or Transmission**: Exposes sensitive data (e.g. tokens) when stored/sent without protection (e.g. weak encryption scheme). Prevented by using stronger encryption and by avoiding hard-coded secret (use Zero Knowledge Problem).
5. **Improper Error Handling & Insufficient Access Control**: Error messages leak system details, and weak access rules let users open restricted actions. Prevented by hiding internal error details and enforcing proper access permissions.

---

## Syllabus

### Module 3

- [ ] Concept of architecture
- [ ] Views and viewpoints
- [ ] Blueprint of enterprise architecture (logical, technical, data, infrastructure)

### Module 4

- [ ] Defining a construction plan
- [ ] Defining a package structure
- [ ] Configuration management plan
- [ ] Development environment
- [ ] Software construction maps
- [ ] Construction of solution layers
- [ ] Code review
- [ ] Static code analysis
- [ ] Build process
- [ ] Unit testing
- [ ] Dynamic code analysis

### Module 5

- [ ] Types and methods of testing an EA
- [ ] Testing levels and approaches
- [ ] Testing environments
- [ ] Integration testing
- [ ] System testing
- [ ] Performance testing
- [ ] Penetration testing
- [ ] Usability testing
- [ ] Globalization testing
- [ ] Interface testing
- [ ] User acceptance testing
- [ ] Rolling out an EA
