// Problem 1 — Sum of all distinct elements from two sets
// Description

// Given two arrays (Set1 and Set2), find the sum of elements that are not common (distinct across both sets).

Algorithm: sum_distinct_elements
ALGORITHM sum_distinct_elements
VAR
    Set1, Set2 : ARRAY OF INTEGER;
    i, j, sum : INTEGER;
    found : BOOLEAN;
BEGIN
    // Example initialization
    Set1 := [3, 1, 7, 9];
    Set2 := [2, 4, 1, 9, 3];
    sum := 0;

    // Step 1: Add elements from Set1 that are not in Set2
    FOR i FROM 0 TO length(Set1)-1 DO
        found := FALSE;
        FOR j FROM 0 TO length(Set2)-1 DO
            IF Set1[i] = Set2[j] THEN
                found := TRUE;
                BREAK;
            END_IF
        END_FOR
        IF found = FALSE THEN
            sum := sum + Set1[i];
        END_IF
    END_FOR

    // Step 2: Add elements from Set2 that are not in Set1
    FOR i FROM 0 TO length(Set2)-1 DO
        found := FALSE;
        FOR j FROM 0 TO length(Set1)-1 DO
            IF Set2[i] = Set1[j] THEN
                found := TRUE;
                BREAK;
            END_IF
        END_FOR
        IF found = FALSE THEN
            sum := sum + Set2[i];
        END_IF
    END_FOR

    Write("Sum of distinct elements = ", sum);

    

// Problem 2 — Dot Product and Orthogonality
// Part A — Using a procedure (dot_product)

    Procedure dot_product
PROCEDURE dot_product(VAR v1, v2 : ARRAY OF REAL; VAR ps : REAL)
VAR
    i : INTEGER;
BEGIN
    ps := 0;
    FOR i FROM 0 TO length(v1)-1 DO
        ps := ps + (v1[i] * v2[i]);
    END_FOR
END_PROCEDURE

Algorithm orthogonal_vectors
ALGORITHM orthogonal_vectors
VAR
    v1, v2 : ARRAY OF REAL;
    ps : REAL;
    n, i : INTEGER;
BEGIN
    Write("Enter number of vector pairs: ");
    Read(n);

    FOR i FROM 1 TO n DO
        Write("Enter vector v1: ");
        Read(v1);
        Write("Enter vector v2: ");
        Read(v2);

        dot_product(v1, v2, ps);

        IF ps = 0 THEN
            Write("Vectors ", i, " are orthogonal");
        ELSE
            Write("Vectors ", i, " are not orthogonal");
        END_IF
    END_FOR
END

Part B — Using a function instead of a procedure

If we want to use a function that returns the dot product directly:

Function dot_product
FUNCTION dot_product(v1, v2 : ARRAY OF REAL) : REAL
VAR
    i : INTEGER;
    ps : REAL;
BEGIN
    ps := 0;
    FOR i FROM 0 TO length(v1)-1 DO
        ps := ps + (v1[i] * v2[i]);
    END_FOR
    RETURN ps;
END_FUNCTION

Algorithm orthogonal_vectors_with_function
ALGORITHM orthogonal_vectors_with_function
VAR
    v1, v2 : ARRAY OF REAL;
    ps : REAL;
    n, i : INTEGER;
BEGIN
    Write("Enter number of vector pairs: ");
    Read(n);

    FOR i FROM 1 TO n DO
        Write("Enter vector v1: ");
        Read(v1);
        Write("Enter vector v2: ");
        Read(v2);

        ps := dot_product(v1, v2);

        IF ps = 0 THEN
            Write("Vectors ", i, " are orthogonal");
        ELSE
            Write("Vectors ", i, " are not orthogonal");
        END_IF
    END_FOR
END